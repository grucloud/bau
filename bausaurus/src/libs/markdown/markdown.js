import {
  all,
  and,
  callProp,
  eq,
  first,
  get,
  gt,
  isEmpty,
  or,
  pipe,
  some,
  switchCase,
  unless,
} from "riocuru";

import { readBlocks } from "./block.js";
import { parseInline } from "./inline.js";
import { trimSpaces } from "./text.js";

export { findNodes, toText } from "./nodes.js";
export { toHtml } from "./toHtml.js";

const joinLines = pipe(({ lines }) => lines.join("\n"), trimSpaces);

const endOf = ({ end, children = [] }) =>
  Math.max(end, ...children.slice(-1).map((child) => endOf(child)));

const isAfterGap = gt(
  ({ block, previous }) => block.start - endOf(previous),
  1
);

// Is there an empty line between two blocks ?
const hasGap = pipe(
  (blocks) =>
    blocks.slice(1).map((block, index) => ({ block, previous: blocks[index] })),
  some(isAfterGap)
);

// The items of a loose list have paragraphs
const isLoose = pipe(
  get("children"),
  or(hasGap, some(pipe(get("children"), hasGap)))
);

const TASK = /^\[([ \t\nxX])\][ \t\n]([^]*)$/;

// - [x] a task
const isTask = and(
  get("parser.gfm"),
  eq(get("block.children[0].type"), "paragraph"),
  ({ block }) => TASK.test(joinLines(first(block.children)))
);

const toTask = ({ parser, block: { children } }) =>
  pipe(
    children,
    first,
    joinLines,
    callProp("match", TASK),
    ([, mark, text]) => ({
      type: "listItem",
      isChecked: /x/i.test(mark),
      children: [
        { type: "paragraph", children: parseInline({ parser, text }) },
        ...toNodes({ parser, children: children.slice(1) }),
      ],
    })
  );

const toParagraph = switchCase(
  pipe(get("block.lines"), isEmpty),
  () => [],
  ({ parser, block }) => ({
    type: "paragraph",
    children: parseInline({ parser, text: joinLines(block) }),
  })
);

const toHeading = ({ parser, block }) => ({
  type: "heading",
  depth: block.depth,
  children: parseInline({ parser, text: joinLines(block) }),
});

const toRow = (parser) => (cells) => ({
  type: "tableRow",
  children: cells.map((text) => ({
    type: "tableCell",
    children: parseInline({ parser, text, isCell: true }),
  })),
});

const toTable = ({ parser, block: { align, rows } }) => ({
  type: "table",
  align,
  children: rows.map(toRow(parser)),
});

const toList = pipe(
  ({ parser, block }) => ({
    ...block,
    children: toNodes({ parser, children: block.children }),
    isLoose: isLoose(block),
  }),
  all({
    type: get("type"),
    // The number of the first item, for an ordered list
    start: pipe(get("digits"), unless(isEmpty, Number)),
    isLoose: get("isLoose"),
    children: get("children"),
  })
);

const toContainer = ({ parser, block: { type, children } }) => ({
  type,
  children: toNodes({ parser, children }),
});

// The first word after ``` is the language
const toFence = pipe(
  get("block"),
  all({
    type: () => "code",
    language: pipe(get("info"), callProp("match", /^[^ \t]*/), first),
    value: ({ lines }) => lines.join("\n"),
  })
);

const toCode = ({ block: { lines } }) => ({
  type: "code",
  value: pipe(
    lines,
    callProp("join", "\n"),
    callProp("replace", /\n[ \t\n]*$/, "")
  ),
});

const converters = {
  blockquote: toContainer,
  list: toList,
  listItem: switchCase(isTask, toTask, toContainer),
  // The footnotes go at the end of the document
  footnoteDefinition: () => [],
  paragraph: toParagraph,
  heading: toHeading,
  fence: toFence,
  code: toCode,
  html: ({ block: { lines } }) => ({ type: "html", value: lines.join("\n") }),
  thematicBreak: () => ({ type: "thematicBreak" }),
  table: toTable,
};

const toNodes = ({ parser, children }) =>
  children.flatMap((block) => converters[block.type]({ parser, block }));

const toFootnote =
  (parser) =>
  ([label, { children }]) => ({
    type: "footnoteDefinition",
    label,
    children: toNodes({ parser, children }),
  });

const toRoot = (parser) => ({
  type: "root",
  children: [
    ...toNodes({ parser, children: parser.root.children }),
    ...Array.from(parser.footnotes, toFootnote(parser)),
  ],
});

// parseMarkdown()(text) => the tree of the document.
// Without `gfm`, it only reads CommonMark.
export const parseMarkdown =
  ({ gfm = true } = {}) =>
  (text) =>
    pipe({ text, gfm }, readBlocks, toRoot);
