import {
  assign,
  callProp,
  eq,
  forEach,
  get,
  last,
  lt,
  objOf,
  pipe,
  size,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

import {
  matchContainers,
  openFootnote,
  openItem,
  openQuote,
  startsFootnote,
  startsItem,
  startsQuote,
} from "./containers.js";
import {
  addBreak,
  addCode,
  addFence,
  addHeading,
  addHtml,
  addTable,
  addText,
  closeHeading,
  continueLeaf,
  endsHeading,
  endsTableTitles,
  startsBreak,
  startsCode,
  startsFence,
  startsHeading,
  startsHtml,
} from "./leaves.js";
import { dropIndent, indentOf, isBlank, isIndented } from "./line.js";
import { closeLeaf, closeTo, createParser } from "./parser.js";

// The blocks of a document, read line after line

const isList = eq(get("type"), "list");

// Only an item goes directly in a list
const leaveList = assign({
  list: pipe(get("parents"), last),
  parents: pipe(get("parents"), callProp("slice", 0, -1)),
});

const toParams = pipe(
  assign({
    indent: pipe(get("line"), indentOf),
    content: pipe(get("line"), dropIndent),
  }),
  when(pipe(get("parents"), last, isList), leaveList)
);

// What follows the marker of a quote or of an item may be any block
const readRest = ({ parser, rest }) =>
  readBlock({ parser, parents: parser.open, line: rest, isLazy: false });

const openThen = (open) => pipe(assign({ rest: open }), readRest);

const readContent = pipe(
  toParams,
  switchCase(
    startsCode,
    addCode,
    isIndented,
    addText,
    endsHeading,
    closeHeading((params) => readContent(params)),
    startsQuote,
    openThen(openQuote),
    startsItem,
    openThen(openItem),
    startsFootnote,
    openThen(openFootnote),
    endsTableTitles,
    addTable,
    startsHeading,
    addHeading,
    startsFence,
    addFence,
    startsHtml,
    addHtml,
    startsBreak,
    addBreak,
    addText
  )
);

const readBlock = switchCase(pipe(get("line"), isBlank), closeTo, readContent);

const readLine = pipe(
  tap(({ parser }) => {
    parser.number += 1;
  }),
  // The first block is the root
  ({ parser, text }) => ({ parser, line: { text, column: 0 }, depth: 1 }),
  ({ parser, ...params }) => ({
    parser,
    ...matchContainers({ parser, ...params }),
  }),
  // Some blocks around are not continued by the line
  assign({
    isLazy: lt(pipe(get("parents"), size), pipe(get("parser.open"), size)),
  }),
  unless(continueLeaf, readBlock)
);

const toLines = pipe(
  callProp("replace", /^\uFEFF/, ""),
  callProp("replaceAll", "\0", "\uFFFD"),
  callProp("replace", /\r\n?/g, "\n"),
  callProp("replace", /\n$/, ""),
  callProp("split", "\n")
);

export const readBlocks = ({ text, gfm }) =>
  pipe(
    { gfm },
    createParser,
    tap((parser) =>
      pipe(text, toLines, forEach(pipe((text) => ({ parser, text }), readLine)))
    ),
    tap(pipe(objOf("parser"), closeLeaf))
  );
