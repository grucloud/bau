import { and, callProp, map, pipe, size, switchCase } from "riocuru";

import { trimSpaces } from "./text.js";

// The rows of a table: | a | b |

const DELIMITER = /^\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;

// An escaped "|" is in the text of its cell
const CELL = /((?:\\[\\|]|[^|])*)(?:\||$)/g;

export const splitCells = pipe(
  trimSpaces,
  callProp("replace", /^\|/, ""),
  callProp("matchAll", CELL),
  Array.from,
  // The end of the line
  callProp("slice", 0, -1),
  map(([, cell]) => trimSpaces(cell))
);

export const countCells = pipe(splitCells, size);

const startsWithColon = callProp("startsWith", ":");
const endsWithColon = callProp("endsWith", ":");

const toAlign = switchCase(
  and(startsWithColon, endsWithColon),
  "center",
  startsWithColon,
  "left",
  endsWithColon,
  "right",
  undefined
);

const isDelimiter = and(
  (text) => /[|:]/.test(text),
  (text) => DELIMITER.test(text)
);

// The alignment of the columns, from the line after the titles.
// It is empty for another line.
export const readAlign = switchCase(
  isDelimiter,
  pipe(splitCells, map(toAlign)),
  () => []
);
