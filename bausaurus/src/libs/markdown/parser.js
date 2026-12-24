import {
  all,
  assign,
  callProp,
  eq,
  get,
  identity,
  isEmpty,
  last,
  map,
  pipe,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";

import { readDefinition } from "./link.js";
import { normalizeLabel } from "./text.js";

// The state of the reading of the blocks, line after line:
// the open blocks from the root, the last one being read, and what is defined.

export const createParser = ({ gfm }) =>
  pipe({ type: "root", start: 0, end: 0, children: [] }, (root) => ({
    gfm,
    // The characters of the emphasis
    markers: pipe(gfm, switchCase(Boolean, "*_~", "*_")),
    root,
    open: [root],
    // A paragraph, a code, html or a table which may go on
    leaf: undefined,
    definitions: new Map(),
    footnotes: new Map(),
    number: 0,
  }));

export const isInParagraph = eq(get("parser.leaf.type"), "paragraph");

// The first one wins
export const define = pipe(
  assign({ key: pipe(get("label"), normalizeLabel) }),
  unless(
    ({ map, key }) => map.has(key),
    ({ map, key, value }) => map.set(key, value)
  )
);

const defineLink = pipe(
  ({ parser, found: { label, url, title } }) => ({
    map: parser.definitions,
    label,
    value: { url, title },
  }),
  define
);

// Reads the definition at the start of the text, if there is one
const takeDefinition = pipe(
  all({
    state: identity,
    parser: get("parser"),
    found: pipe(get("text"), readDefinition),
  }),
  tap(
    when(
      get("found"),
      pipe(tap(defineLink), ({ state, found }) => {
        state.text = state.text.slice(found.position);
      })
    )
  ),
  get("found")
);

function* takeDefinitions(state) {
  while (takeDefinition(state)) {
    yield state;
  }
}

// The definitions at the start of a paragraph are not in its text
export const extractDefinitions = pipe(
  ({ parser }) => ({ parser, text: parser.leaf.lines.join("\n") }),
  tap(pipe(takeDefinitions, Array.from)),
  assign({
    lines: pipe(
      get("text"),
      switchCase(isEmpty, () => [], callProp("split", "\n"))
    ),
  }),
  tap(({ parser, lines }) => {
    parser.leaf.lines = lines;
  })
);

const endLeaf = ({ parser }) => {
  parser.leaf = undefined;
};

export const closeLeaf = pipe(
  tap(when(isInParagraph, extractDefinitions)),
  tap(endLeaf)
);

export const closeTo = ({ parser, parents }) => {
  closeLeaf({ parser });
  parser.open = parents;
};

// A new block, in the last of its parents
export const addBlock = pipe(
  tap(closeTo),
  all({
    siblings: pipe(get("parents"), last, get("children")),
    block: ({ parser: { number }, block }) => ({
      start: number,
      end: number,
      ...block,
    }),
  }),
  tap(({ siblings, block }) => siblings.push(block)),
  get("block")
);

export const addLeaf = (params) =>
  pipe(
    params,
    addBlock,
    tap((block) => {
      params.parser.leaf = block;
    })
  );

export const addContainer = ({ parser, parents, block }) =>
  pipe(
    { parser, parents, block: { children: [], ...block } },
    addBlock,
    tap((block) => {
      parser.open = [...parents, block];
    })
  );
