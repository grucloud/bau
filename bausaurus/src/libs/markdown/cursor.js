import {
  callProp,
  eq,
  first,
  isEmpty,
  pipe,
  reduce,
  tap,
  unless,
} from "riocuru";

// A place in a text: { text, position }.
// A reader gives the cursor after what it reads, with what it finds,
// or null when the text does not match.

export const isAt = (char) =>
  eq(({ text, position }) => text.charAt(position), char);

const moveTo = (position) =>
  tap((regex) => {
    regex.lastIndex = position;
  });

// The regular expressions are sticky: they match at the position
export const matchAt =
  (regex) =>
  ({ text, position }) =>
    pipe(regex, moveTo(position), callProp("exec", text));

// `toValues` gives what is found, from the match
export const readMatch =
  ({ regex, toValues }) =>
  (cursor) =>
    pipe(
      cursor,
      matchAt(regex),
      unless(isEmpty, (match) => ({
        ...cursor,
        ...toValues?.(match),
        position: cursor.position + first(match).length,
      }))
    );

// One reader after the other
export const readAll = (readers) => (cursor) =>
  pipe(
    readers,
    reduce((next, read) => pipe(next, unless(isEmpty, read)), cursor)
  );

// The first reader that matches
export const readFirst = (readers) => (cursor) =>
  pipe(
    readers,
    reduce((found, read) => found ?? read(cursor), null)
  );

export const readOptional = (read) => (cursor) => read(cursor) ?? cursor;
