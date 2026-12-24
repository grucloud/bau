import { and, eq, get, gt, lt, pipe, switchCase } from "riocuru";

import { isAt, readAll, readFirst, readMatch, readOptional } from "./cursor.js";
import { decodeText } from "./text.js";

// The url and the title of a link, shared by the links and their definitions

const readSpaces = readMatch({ regex: /[ \t\n]*/y });

const readEnclosedUrl = readMatch({
  regex: /<((?:\\[^\n]|[^<>\\\n])*)>/y,
  toValues: ([, url]) => ({ url: decodeText(url) }),
});

const readUrlPart = readMatch({ regex: /(?:\\[()\\]|[^ \0-\x1F\x7F()])*/y });

const readParenthesis =
  (step) =>
  ({ text, position, depth }) =>
    findUrlEnd({ text, position: position + 1, depth: depth + step });

// The parentheses of a url go by pair
const findUrlEnd = pipe(
  readUrlPart,
  switchCase(
    isAt("("),
    readParenthesis(1),
    and(isAt(")"), gt(get("depth"), 0)),
    readParenthesis(-1),
    eq(get("depth"), 0),
    get("position"),
    null
  )
);

const readPlainUrl = (cursor) =>
  pipe(
    { ...cursor, depth: 0 },
    findUrlEnd,
    switchCase(
      lt(cursor.position),
      (end) => ({
        ...cursor,
        url: decodeText(cursor.text.slice(cursor.position, end)),
        position: end,
      }),
      null
    )
  );

const readUrl = switchCase(isAt("<"), readEnclosedUrl, readPlainUrl);

// There are spaces between a url and its title
const readTitle = readAll([
  readMatch({ regex: /[ \t\n]+/y }),
  readMatch({
    regex:
      /"((?:\\[^]|[^"\\])*)"|'((?:\\[^]|[^'\\])*)'|\(((?:\\[^]|[^()\\])*)\)/y,
    toValues: ([, double, single, parentheses]) => ({
      title: decodeText(double ?? single ?? parentheses),
    }),
  }),
]);

// (url "title"), after the text of a link
export const readResource = readAll([
  readMatch({ regex: /\(/y, toValues: () => ({ url: "" }) }),
  readSpaces,
  readOptional(readAll([readUrl, readOptional(readTitle)])),
  readSpaces,
  readMatch({ regex: /\)/y }),
]);

const LABEL = "\\[(?=[^\\]]*[^ \\t\\n\\]])((?:\\\\[^]|[^[\\]\\\\]){1,999})\\]";

const toLabel = ([, label]) => ({ label });

export const readLabel = readMatch({
  regex: new RegExp(LABEL, "y"),
  toValues: toLabel,
});

const readLineEnd = readMatch({ regex: /[ \t]*(?:\n|$)/y });

// [label]: url "title", at the start of a paragraph
export const readDefinition = pipe(
  (text) => ({ text, position: 0 }),
  readAll([
    readMatch({ regex: new RegExp(`${LABEL}:`, "y"), toValues: toLabel }),
    readSpaces,
    readUrl,
    readFirst([readAll([readTitle, readLineEnd]), readLineEnd]),
  ])
);
