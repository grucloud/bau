import {
  callProp,
  eq,
  first,
  get,
  gte,
  pipe,
  reduce,
  switchCase,
  when,
} from "riocuru";

// A line, or what is left of it after the markers of the blocks around it:
// { text, column }. The column in the original line gives the width of a tab.

const TAB_SIZE = 4;

const widthOf = switchCase(
  eq(get("char"), "\t"),
  ({ column }) => TAB_SIZE - (column % TAB_SIZE),
  1
);

export const isBlank = ({ text }) => /^[ \t]*$/.test(text);

const startsWithSpace = ({ text }) => /^[ \t]/.test(text);

// The number of columns before the content
export const indentOf = ({ text, column }) =>
  pipe(
    text,
    callProp("match", /^[ \t]*/),
    first,
    Array.from,
    reduce(
      (width, char) => width + widthOf({ char, column: column + width }),
      0
    )
  );

// What is left of a tab becomes spaces
const dropColumn = ({ text, column }) => ({
  text: text
    .slice(1)
    .padStart(text.length + widthOf({ char: first(text), column }) - 2),
  column: column + 1,
});

const dropSpace = when(startsWithSpace, dropColumn);

// Removes up to `count` columns of spaces
export const dropColumns = (count) =>
  pipe(
    (line) => [line, ...Array.from({ length: count })],
    reduce((rest) => dropSpace(rest))
  );

export const dropIndent = (line) =>
  pipe(line, indentOf, (indent) => dropColumns(indent)(line));

// Removes a marker, such as ">"
export const dropMarker =
  (length) =>
  ({ text, column }) => ({
    text: text.slice(length),
    column: column + length,
  });

// A line with 4 spaces before its content is a code
export const CODE_INDENT = 4;

export const isIndented = gte(get("indent"), CODE_INDENT);

export const THEMATIC_BREAK =
  /^(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/;
