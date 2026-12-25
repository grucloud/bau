import {
  all,
  and,
  assign,
  callProp,
  eq,
  first,
  get,
  identity,
  isIn,
  last,
  map,
  not,
  or,
  pipe,
  reduce,
  size,
  switchCase,
} from "riocuru";

import { isPunctuation, isSpace } from "./text.js";

// *a*, **a**, _a_ and ~a~

const isTilde = eq(get("char"), "~");
const isUnderscore = eq(get("char"), "_");

// Is it next to a word on the `inner` side ?
const isNextTo = ({ inner, outer }) =>
  or(
    and(
      pipe(get(inner), not(isSpace)),
      or(
        pipe(get(inner), not(isPunctuation)),
        pipe(get(outer), isSpace),
        pipe(get(outer), isPunctuation)
      )
    ),
    and(not(isTilde), get(inner), ({ [inner]: char, markers }) =>
      pipe(char, isIn(markers))
    )
  );

const isBeforeWord = isNextTo({ inner: "after", outer: "before" });
const isAfterWord = isNextTo({ inner: "before", outer: "after" });

const isSpaceOrPunctuation = or(isSpace, isPunctuation);

// { run, before, after, markers } to a delimiter.
// An underscore inside a word is only a character.
export const toDelimiter = pipe(
  assign({ char: pipe(get("run"), first), size: pipe(get("run"), size) }),
  all({
    type: () => "delimiter",
    char: get("char"),
    size: get("size"),
    canOpen: and(
      isBeforeWord,
      or(
        not(isUnderscore),
        not(isAfterWord),
        pipe(get("before"), isSpaceOrPunctuation)
      )
    ),
    canClose: and(
      isAfterWord,
      or(
        not(isUnderscore),
        not(isBeforeWord),
        pipe(get("after"), isSpaceOrPunctuation)
      )
    ),
  })
);

const isDelimiter = eq(get("type"), "delimiter");

const isMultipleOf3 = eq((length) => length % 3, 0);

const hasRightSize = switchCase(
  pipe(get("closer"), isTilde),
  eq(get("opener.size"), get("closer.size")),
  not(
    and(
      or(get("opener.canClose"), get("closer.canOpen")),
      pipe(get("closer.size"), not(isMultipleOf3)),
      pipe(({ opener, closer }) => opener.size + closer.size, isMultipleOf3)
    )
  )
);

const isOpenerOf = (closer) =>
  and(isDelimiter, get("canOpen"), eq(get("char"), closer.char), (opener) =>
    hasRightSize({ opener, closer })
  );

const usedSize = switchCase(
  pipe(get("closer"), isTilde),
  get("closer.size"),
  ({ opener, closer }) => Math.min(2, opener.size, closer.size)
);

const toType = switchCase(
  pipe(get("closer"), isTilde),
  "delete",
  eq(get("size"), 2),
  "strong",
  "emphasis"
);

// What is not used of a delimiter
const shorten = switchCase(
  eq(get("delimiter.size"), get("size")),
  () => [],
  ({ delimiter, size }) => [{ ...delimiter, size: delimiter.size - size }]
);

const wrapNodes = pipe(
  assign({ opener: ({ nodes, index }) => nodes[index] }),
  assign({ size: usedSize }),
  ({ nodes, index, opener, closer, size }) => ({
    nodes: [
      ...nodes.slice(0, index),
      ...shorten({ delimiter: opener, size }),
      {
        type: toType({ closer, size }),
        children: toTexts(nodes.slice(index + 1)),
      },
    ],
    rest: shorten({ delimiter: closer, size }),
  }),
  // What is left of the closer may close another opener
  ({ nodes, rest }) =>
    pipe(
      rest,
      reduce((done, closer) => closeDelimiter({ nodes: done, closer }), nodes)
    )
);

const closeDelimiter = ({ nodes, closer }) =>
  pipe(
    nodes,
    callProp("findLastIndex", (node) => isOpenerOf(closer)(node)),
    switchCase(
      eq(-1),
      () => [...nodes, closer],
      pipe((index) => ({ nodes, index, closer }), wrapNodes)
    )
  );

// What does not open or close anything is a text
const toText = switchCase(
  isDelimiter,
  ({ char, size }) => ({ type: "text", value: char.repeat(size) }),
  eq(get("type"), "opener"),
  all({ type: () => "text", value: get("value") }),
  identity
);

const isText = eq(get("type"), "text");

// One text instead of several ones in a row
const joinTexts = reduce(
  (nodes, node) =>
    pipe(
      nodes,
      switchCase(
        and(pipe(last, isText), () => isText(node)),
        () => [
          ...nodes.slice(0, -1),
          { type: "text", value: `${last(nodes).value}${node.value}` },
        ],
        () => [...nodes, node]
      )
    ),
  () => []
);

export const toTexts = pipe(map(toText), joinTexts);

export const resolveEmphasis = pipe(
  reduce(
    (nodes, node) =>
      pipe(
        node,
        switchCase(
          and(isDelimiter, get("canClose")),
          pipe((closer) => ({ nodes, closer }), closeDelimiter),
          () => [...nodes, node]
        )
      ),
    () => []
  ),
  toTexts
);
