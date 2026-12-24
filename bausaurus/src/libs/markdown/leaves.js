import {
  all,
  and,
  assign,
  callProp,
  eq,
  first,
  get,
  gte,
  isEmpty,
  last,
  not,
  or,
  pipe,
  set,
  size,
  switchCase,
  tap,
  when,
} from "riocuru";

import { findHtmlKind, HTML_ENDS } from "./html.js";
import {
  CODE_INDENT,
  dropColumns,
  dropIndent,
  indentOf,
  isBlank,
  THEMATIC_BREAK,
} from "./line.js";
import {
  addBlock,
  addLeaf,
  closeLeaf,
  extractDefinitions,
  isInParagraph,
} from "./parser.js";
import { countCells, readAlign, splitCells } from "./table.js";
import { decodeText, trimSpaces } from "./text.js";

// The blocks with a text: titles, codes, html, tables and paragraphs

const isIndented = gte(pipe(get("line"), indentOf), CODE_INDENT);
const isBlankLine = pipe(get("line"), isBlank);

const matches =
  (regex) =>
  ({ content }) =>
    regex.test(content.text);

const isDirectlyInParagraph = and(not(get("isLazy")), isInParagraph);

const goTo = ({ parser, block }) => {
  block.end = parser.number;
};

const addLine =
  (toText) =>
  ({ block, line }) => {
    block.lines.push(toText({ block, line }));
  };

// ---- # Title

const HEADING = /^(#{1,6})(?=[ \t]|$)/;

export const startsHeading = matches(HEADING);

// The "#" at the end are not in the title
const toTitle = pipe(
  callProp("replace", HEADING, ""),
  callProp("replace", /[ \t]+$/, ""),
  callProp("replace", /(^|[ \t]+)#+$/, "")
);

const toHeading = pipe(
  get("content.text"),
  all({
    type: () => "heading",
    depth: pipe(callProp("match", /^#+/), first, size),
    lines: (text) => [toTitle(text)],
  })
);

export const addHeading = pipe(assign({ block: toHeading }), addBlock);

// ---- A title above === or ---

export const endsHeading = and(
  isDirectlyInParagraph,
  matches(/^(?:=+|-+)[ \t]*$/)
);

const toDepth = pipe(
  get("content.text"),
  switchCase(callProp("startsWith", "="), 1, 2)
);

const toUnderlined = pipe(
  assign({ depth: toDepth }),
  tap(({ parser, depth }) => {
    parser.leaf.type = "heading";
    parser.leaf.depth = depth;
    parser.leaf.end = parser.number;
  }),
  closeLeaf
);

// There may be only definitions above: the line is then read again
export const closeHeading = (readAgain) =>
  pipe(
    tap(extractDefinitions),
    switchCase(
      pipe(get("parser.leaf.lines"), isEmpty),
      pipe(tap(closeLeaf), readAgain),
      toUnderlined
    )
  );

// ---- ```

const FENCE = /^(`{3,}(?!.*`)|~{3,})(.*)$/;

export const startsFence = matches(FENCE);

const toFence = pipe(
  ({ content, indent }) => [indent, ...content.text.match(FENCE)],
  ([indent, , fence, info]) => ({
    type: "fence",
    fence,
    indent,
    info: decodeText(trimSpaces(info)),
    lines: [],
  })
);

export const addFence = pipe(assign({ block: toFence }), addLeaf);

const endsFence = and(not(isIndented), ({ line, block }) =>
  pipe(
    line,
    dropIndent,
    get("text"),
    callProp("match", /^(`{3,}|~{3,})[ \t]*$/),
    get("[1]", ""),
    callProp("startsWith", block.fence)
  )
);

const continueFence = pipe(
  tap(goTo),
  switchCase(
    endsFence,
    tap(closeLeaf),
    tap(addLine(({ block, line }) => dropColumns(block.indent)(line).text))
  ),
  () => true
);

// ---- A code made by its indentation

const toCodeLine = pipe(get("line"), dropColumns(CODE_INDENT), get("text"));

export const startsCode = and(isIndented, not(isInParagraph));

const toCode = pipe(toCodeLine, (line) => ({ type: "code", lines: [line] }));

export const addCode = pipe(assign({ block: toCode }), addLeaf);

const continueCode = switchCase(
  or(isBlankLine, isIndented),
  pipe(tap(addLine(toCodeLine)), tap(when(not(isBlankLine), goTo)), () => true),
  false
);

// ---- html

const kindOf = pipe(get("content.text"), findHtmlKind);

// A tag which is not known as a block does not end a paragraph
export const startsHtml = switchCase(
  isInParagraph,
  pipe(kindOf, and(Boolean, not(eq("tag")))),
  kindOf
);

const isHtmlEnd = ({ block, line }) =>
  Boolean(HTML_ENDS[block.kind]?.test(line.text));

const toHtmlBlock = all({
  type: () => "html",
  kind: kindOf,
  lines: ({ line }) => [line.text],
});

export const addHtml = pipe(
  assign({ block: toHtmlBlock }),
  tap(addLeaf),
  when(isHtmlEnd, closeLeaf)
);

const continueHtml = switchCase(
  and(
    isBlankLine,
    not(({ block }) => HTML_ENDS[block.kind])
  ),
  false,
  pipe(
    tap(addLine(get("line.text"))),
    tap(goTo),
    tap(when(isHtmlEnd, closeLeaf)),
    () => true
  )
);

// ---- ---

export const startsBreak = matches(THEMATIC_BREAK);

export const addBreak = pipe(set("block", { type: "thematicBreak" }), addBlock);

// ---- | a | b |

const countColumns = pipe(get("content.text"), readAlign, size);

const hasRightTitles = and(
  countColumns,
  eq(countColumns, pipe(get("parser.leaf.lines"), last, countCells))
);

export const endsTableTitles = and(
  get("parser.gfm"),
  isDirectlyInParagraph,
  hasRightTitles
);

// The titles are the last line of the paragraph above
const dropEmptyParagraph = when(
  pipe(get("parser.leaf.lines"), isEmpty),
  ({ parents }) => last(parents).children.pop()
);

const toTable = ({ titles, parser, content }) => ({
  type: "table",
  start: parser.number - 1,
  align: readAlign(content.text),
  rows: [splitCells(titles)],
});

export const addTable = pipe(
  assign({ titles: ({ parser }) => parser.leaf.lines.pop() }),
  tap(dropEmptyParagraph),
  assign({ block: toTable }),
  addLeaf
);

// ---- The other lines

const isInTable = and(not(get("isLazy")), eq(get("parser.leaf.type"), "table"));

const addRow = ({ parser, content }) => {
  parser.leaf.rows.push(splitCells(content.text));
  goTo({ parser, block: parser.leaf });
};

const addToParagraph = ({ parser, content }) => {
  parser.leaf.lines.push(content.text);
  goTo({ parser, block: parser.leaf });
};

const toParagraph = ({ content }) => ({
  type: "paragraph",
  lines: [content.text],
});

const addParagraph = pipe(assign({ block: toParagraph }), addLeaf);

export const addText = switchCase(
  isInParagraph,
  addToParagraph,
  isInTable,
  addRow,
  addParagraph
);

const continueWith = {
  fence: continueFence,
  code: continueCode,
  html: continueHtml,
};

const canContinue = and(not(get("isLazy")), ({ parser }) =>
  Object.hasOwn(continueWith, parser.leaf?.type ?? "")
);

// Is the line in the block being read ? It is then added to it.
export const continueLeaf = switchCase(
  canContinue,
  ({ parser, line }) =>
    continueWith[parser.leaf.type]({ parser, line, block: parser.leaf }),
  false
);
