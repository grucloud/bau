import {
  all,
  and,
  assign,
  callProp,
  eq,
  get,
  gt,
  gte,
  isEmpty,
  not,
  or,
  pipe,
  set,
  switchCase,
  tap,
  unless,
} from "riocuru";

import {
  CODE_INDENT,
  dropColumns,
  dropIndent,
  dropMarker,
  indentOf,
  isBlank,
  THEMATIC_BREAK,
} from "./line.js";
import { addContainer, closeTo, define, isInParagraph } from "./parser.js";

// The blocks around other ones: quotes, lists and footnotes

const isIndented = gte(pipe(get("line"), indentOf), CODE_INDENT);
const isBlankLine = pipe(get("line"), isBlank);

// ---- quotes

const isQuote = ({ text }) => text.startsWith(">");

const dropQuote = pipe(dropMarker(1), dropColumns(1));

const continueQuote = switchCase(
  and(not(isIndented), pipe(get("line"), dropIndent, isQuote)),
  pipe(
    tap(({ block, parser }) => {
      block.end = parser.number;
    }),
    get("line"),
    dropIndent,
    dropQuote
  ),
  null
);

export const startsQuote = pipe(get("content"), isQuote);

export const openQuote = pipe(
  tap(pipe(set("block", { type: "blockquote" }), addContainer)),
  get("content"),
  dropQuote
);

// ---- lists

const LIST_MARKER = /^(?:([*+-])|(\d{1,9})([.)]))(?=[ \t]|$)/;

const readMarker = pipe(
  get("text"),
  callProp("match", LIST_MARKER),
  unless(isEmpty, ([marker, bullet, digits, delimiter]) => ({
    size: marker.length,
    // The items of a list are of the same kind
    kind: bullet ?? delimiter,
    digits,
  }))
);

const startsFromOne = or(
  pipe(get("marker.digits"), isEmpty),
  eq(get("marker.digits"), "1")
);

const hasNoContent = ({ content, marker }) =>
  pipe(content, dropMarker(marker.size), isBlank);

// Only a list from 1 with a content goes just after a text
const canStartList = or(
  not(isInParagraph),
  get("list"),
  get("isLazy"),
  and(startsFromOne, not(hasNoContent))
);

export const startsItem = pipe(
  assign({ marker: pipe(get("content"), readMarker) }),
  and(
    get("marker"),
    not(({ content }) => THEMATIC_BREAK.test(content.text)),
    canStartList
  )
);

const isSameList = eq(get("list.kind"), get("marker.kind"));

const openList = switchCase(
  isSameList,
  pipe(
    ({ parser, parents, list }) => ({
      parser,
      parents: [...parents, list],
    }),
    closeTo
  ),
  pipe(
    ({ marker: { kind, digits }, ...params }) => ({
      ...params,
      block: { type: "list", kind, digits },
    }),
    addContainer
  )
);

// The spaces between the marker and the content.
// With more than 4, the content is a code.
const toPadding = switchCase(
  or(isBlank, gt(indentOf, CODE_INDENT)),
  1,
  indentOf
);

const addItem = pipe(
  ({ parser, indent, marker, padding }) => ({
    parser,
    parents: parser.open,
    block: { type: "listItem", indent: indent + marker.size + padding },
  }),
  addContainer
);

export const openItem = pipe(
  assign({ marker: pipe(get("content"), readMarker) }),
  tap(openList),
  assign({ rest: ({ content, marker }) => dropMarker(marker.size)(content) }),
  assign({ padding: pipe(get("rest"), toPadding) }),
  tap(addItem),
  ({ rest, padding }) => dropColumns(padding)(rest)
);

const continueItem = switchCase(
  // An item cannot start with several empty lines
  and(isBlankLine, pipe(get("block.children"), isEmpty)),
  null,
  isBlankLine,
  pipe(get("line"), dropIndent),
  gte(pipe(get("line"), indentOf), get("block.indent")),
  ({ line, block }) => dropColumns(block.indent)(line),
  null
);

// ---- footnotes

const FOOTNOTE = /^\[\^((?:\\[[\]\\]|[^[\]\s]){1,999})\]:/;

export const startsFootnote = and(get("parser.gfm"), ({ content }) =>
  FOOTNOTE.test(content.text)
);

export const openFootnote = pipe(
  assign({ match: ({ content }) => content.text.match(FOOTNOTE) }),
  assign({
    block: ({ match: [, label] }) => ({ type: "footnoteDefinition", label }),
  }),
  tap(
    pipe(
      assign({ value: addContainer }),
      all({
        map: get("parser.footnotes"),
        label: get("block.label"),
        value: get("value"),
      }),
      define
    )
  ),
  ({ content, match: [marker] }) => dropMarker(marker.length)(content),
  dropIndent
);

const continueFootnote = switchCase(
  isBlankLine,
  pipe(get("line"), dropIndent),
  isIndented,
  pipe(get("line"), dropColumns(CODE_INDENT)),
  null
);

// ----

const continueWith = {
  blockquote: continueQuote,
  list: get("line"),
  listItem: continueItem,
  footnoteDefinition: continueFootnote,
};

const continueBlock = switchCase(
  get("block"),
  (params) => continueWith[params.block.type](params),
  null
);

const findBlock = ({ parser, depth }) => parser.open.at(depth);

const matchNext = ({ parser, rest, depth }) =>
  matchContainers({ parser, line: rest, depth: depth + 1 });

// The open blocks the line is in, and the line without their markers
export const matchContainers = pipe(
  assign({ block: findBlock }),
  assign({ rest: continueBlock }),
  switchCase(
    pipe(get("rest"), isEmpty),
    all({
      parents: ({ parser, depth }) => parser.open.slice(0, depth),
      line: get("line"),
    }),
    matchNext
  )
);
