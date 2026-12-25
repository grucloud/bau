import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  first,
  forEach,
  get,
  gte,
  identity,
  isEmpty,
  isIn,
  not,
  pick,
  pipe,
  some,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

import { readAutolink } from "./autolink.js";
import { isAt, matchAt, readAll, readFirst, readMatch } from "./cursor.js";
import { resolveEmphasis, toDelimiter } from "./emphasis.js";
import { INLINE_HTML } from "./html.js";
import { readLabel, readResource } from "./link.js";
import { linkTexts } from "./linkText.js";
import { toText } from "./nodes.js";
import {
  decodeReference,
  ESCAPABLE,
  normalizeLabel,
  REFERENCE_AT,
} from "./text.js";

// The nodes inside a paragraph, a title or a cell.
// The state is a cursor, with the nodes before it and the definitions.

const textNode = (value) => ({ type: "text", value });

const readNode = ({ regex, toNode }) =>
  readMatch({ regex, toValues: (match) => ({ node: toNode(match) }) });

const readBreak = readNode({
  regex: /(?:\\| {2,})\n[ \t]*/y,
  toNode: () => ({ type: "break" }),
});

const readLineEnd = readNode({
  regex: /[ \t]*\n[ \t]*/y,
  toNode: pipe(() => "\n", textNode),
});

const readEscape = readNode({
  regex: new RegExp(`\\\\(${ESCAPABLE})`, "y"),
  toNode: ([, char]) => textNode(char),
});

const readReference = pipe(
  readMatch({
    regex: REFERENCE_AT,
    toValues: ([, reference]) => ({ value: decodeReference(reference) }),
  }),
  switchCase(
    get("value"),
    ({ value, ...state }) => ({ ...state, node: textNode(value) }),
    null
  )
);

const readUrlLink = readNode({
  regex: /<([A-Za-z][A-Za-z0-9+.-]{1,31}:[^\0-\x20\x7F<>]*)>/y,
  toNode: ([, url]) => ({ type: "link", url, children: [textNode(url)] }),
});

const readEmailLink = readNode({
  regex:
    /<([\w.!#$%&'*+/=?^`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*)>/y,
  toNode: ([, email]) => ({
    type: "link",
    url: `mailto:${email}`,
    children: [textNode(email)],
  }),
});

const readHtml = readNode({
  regex: INLINE_HTML,
  toNode: ([value]) => ({ type: "html", value }),
});

// ---- `code`

// A space on each side is for a code which starts or ends with a "`"
const trimCode = when(
  (code) => /^ .*[^ ].* $/.test(code),
  callProp("slice", 1, -1)
);

// An escaped "|" is only a "|" in a cell
const toCode = pipe(
  ({ text, position, closing, isCell }) => ({
    isCell,
    code: text.slice(position, position + closing.index),
  }),
  assign({
    code: pipe(get("code"), callProp("replaceAll", "\n", " "), trimCode),
  }),
  switchCase(
    get("isCell"),
    pipe(
      get("code"),
      callProp("replace", /\\([\\|])/g, (source, char) =>
        pipe(char, switchCase(eq("|"), "|", source))
      )
    ),
    get("code")
  ),
  (value) => ({ type: "inlineCode", value })
);

const readTicks = readMatch({
  regex: /`+/y,
  toValues: ([ticks]) => ({ ticks }),
});

const findClosingTicks = ({ text, position, ticks }) =>
  Array.from(text.slice(position).matchAll(/`+/g)).find(eq(first, ticks));

const readCode = pipe(
  readTicks,
  unless(
    isEmpty,
    pipe(
      assign({ closing: findClosingTicks }),
      switchCase(
        get("closing"),
        assign({
          node: toCode,
          position: ({ position, closing, ticks }) =>
            position + closing.index + ticks.length,
        }),
        assign({ node: pipe(get("ticks"), textNode) })
      )
    )
  )
);

// ---- [text](url), ![text](url), [text][label] and [^label]

const openBracket = ({ value, type }) =>
  readMatch({
    regex: new RegExp(value.replace("[", "\\["), "y"),
    toValues: () => ({ node: { type: "opener", for: type, value } }),
  });

// The text of a link starts after its opener
const readOpener = pipe(
  readFirst([
    openBracket({ value: "![", type: "image" }),
    openBracket({ value: "[", type: "link" }),
  ]),
  unless(
    isEmpty,
    assign({
      node: ({ node, position }) => ({
        ...node,
        isActive: true,
        start: position,
      }),
    })
  )
);

const toFootnote = pipe(
  assign({ label: pipe(get("label"), normalizeLabel) }),
  switchCase(
    ({ label, footnotes }) => footnotes.has(label),
    all({ type: () => "footnoteReference", label: get("label") }),
    null
  )
);

const readFootnote = pipe(
  readMatch({
    regex: /\[\^((?:\\[[\]\\]|[^[\]\s]){1,999})\]/y,
    toValues: ([, label]) => ({ label }),
  }),
  unless(
    isEmpty,
    pipe(assign({ node: toFootnote }), switchCase(get("node"), identity, null))
  )
);

const findDefinition = ({ definitions, label }) =>
  definitions.get(normalizeLabel(label)) ?? null;

// The label of a definition, given after the text or being the text
const readDefined = pipe(
  assign({ target: findDefinition }),
  switchCase(get("target"), identity, null)
);

// What follows "[label]"
const readTarget = readFirst([
  // (url "title")
  pipe(
    readResource,
    unless(isEmpty, assign({ target: pick(["url", "title"]) }))
  ),
  // [another label]
  pipe(readLabel, unless(isEmpty, readDefined)),
  // []
  pipe(readMatch({ regex: /\[\]/y }), unless(isEmpty, readDefined)),
  switchCase(isAt("["), null, readDefined),
]);

const isOpener = eq(get("type"), "opener");

const findOpener = pipe(
  get("nodes"),
  callProp("findLastIndex", (node) => isOpener(node))
);

// There is no link in a link
const deactivateLinks = pipe(
  filter(eq(get("for"), "link")),
  forEach((opener) => {
    opener.isActive = false;
  })
);

const toLinkNode = switchCase(
  eq(get("opener.for"), "image"),
  ({ children, target }) => ({
    type: "image",
    ...target,
    alt: toText(children),
  }),
  ({ children, target }) => ({ type: "link", ...target, children })
);

const isLink = eq(get("node.type"), "link");

const closeLink = pipe(
  assign({
    children: pipe(
      ({ nodes, index }) => nodes.splice(index),
      callProp("slice", 1),
      resolveEmphasis
    ),
  }),
  assign({ node: toLinkNode }),
  tap(when(isLink, pipe(get("nodes"), deactivateLinks)))
);

// The "[" was only a character
const cancelOpener = ({ nodes, index, opener }) => {
  nodes[index] = textNode(opener.value);
};

// The "!" of ![^label] is only a character
const closeFootnote = pipe(
  tap(({ nodes, index }) => nodes.splice(index)),
  tap(({ nodes }) => nodes.push(textNode("!"))),
  assign({ node: get("footnote") })
);

const isImageFootnote = and(eq(get("opener.for"), "image"), ({ label }) =>
  /^\^[^[\]\s]+$/.test(label)
);

const findImageFootnote = switchCase(
  isImageFootnote,
  pipe(
    ({ label, footnotes }) => ({ label: label.slice(1), footnotes }),
    toFootnote
  ),
  null
);

const closeOpener = pipe(
  assign({
    opener: ({ nodes, index }) => nodes[index],
    label: ({ text, nodes, index, position }) =>
      text.slice(nodes[index].start, position - 1),
  }),
  assign({
    next: switchCase(get("opener.isActive"), readTarget, null),
    footnote: findImageFootnote,
  }),
  switchCase(
    get("next"),
    pipe(({ next, opener, index }) => ({ ...next, opener, index }), closeLink),
    get("footnote"),
    closeFootnote,
    pipe(tap(cancelOpener), () => null)
  )
);

const readClosing = pipe(
  readMatch({ regex: /\]/y }),
  unless(
    isEmpty,
    pipe(
      assign({ index: findOpener }),
      switchCase(eq(get("index"), -1), null, closeOpener)
    )
  )
);

// ---- The rest

const isInMarkers = ({ run, markers }) =>
  pipe(run, first, isIn(markers));

const isTooLong = ({ run }) => /^~{3}/.test(run);

const toRunNode = switchCase(
  and(isInMarkers, not(isTooLong)),
  toDelimiter,
  pipe(get("run"), textNode)
);

const readDelimiter = pipe(
  assign({ start: get("position") }),
  readMatch({ regex: /\*+|_+|~+/y, toValues: ([run]) => ({ run }) }),
  unless(
    isEmpty,
    assign({
      node: pipe(
        assign({
          before: ({ text, start }) => text.charAt(start - 1),
          after: ({ text, position }) => text.charAt(position),
        }),
        toRunNode
      ),
    })
  )
);

const isInBrackets = pipe(get("nodes"), some(isOpener));

const readLinkText = pipe(
  switchCase(get("gfm"), readAutolink, null),
  unless(isEmpty, switchCase(isInBrackets, null, identity))
);

// A word, or another character: a link may start inside a word
const readWord = readNode({
  regex: /[a-z\d+.-](?:(?!https?:\/\/)[a-z\d+.-])*|[^]/iy,
  toNode: ([value]) => textNode(value),
});

const readAny = readFirst([
  readBreak,
  readLineEnd,
  readLinkText,
  readEscape,
  readCode,
  readReference,
  readUrlLink,
  readEmailLink,
  readHtml,
  readFootnote,
  readOpener,
  readClosing,
  readDelimiter,
  readWord,
]);

const readNext = pipe(
  all({ state: identity, next: readAny }),
  tap(({ state, next: { node, position } }) => {
    state.nodes.push(node);
    state.position = position;
  })
);

const isAtEnd = gte(get("position"), get("text.length"));

function* readNodes(state) {
  while (!isAtEnd(state)) {
    yield readNext(state);
  }
}

const createState = ({
  text,
  isCell,
  parser: { gfm, markers, definitions, footnotes },
}) => ({
  text,
  isCell,
  gfm,
  markers,
  definitions,
  footnotes,
  position: 0,
  nodes: [],
});

export const parseInline = pipe(
  createState,
  tap(pipe(readNodes, Array.from)),
  assign({ nodes: pipe(get("nodes"), resolveEmphasis) }),
  switchCase(get("gfm"), pipe(get("nodes"), linkTexts), get("nodes"))
);
