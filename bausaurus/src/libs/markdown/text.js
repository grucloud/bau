import { and, callProp, eq, isEmpty, lt, or, pipe, switchCase } from "riocuru";

import { entities } from "./entities.js";

// The texts of Markdown: escapes, character references and characters

export const ESCAPABLE = "[!-/:-@[-`{-~]";

// The tests of a character, which is undefined around the text
export const isSpace = or(isEmpty, (char) => /\s/.test(char));

export const isPunctuation = and(Boolean, (char) =>
  /[\p{P}!-/:-@[-`{-~]/u.test(char)
);

const isReserved = or(
  lt(0x10ffff),
  eq((code) => code & 0xfffe, 0xfffe),
  // A control, half of a pair, or not a character
  (code) =>
    /[\0-\x08\x0B\x0E-\x1F\x7F-\x9F\uD800-\uDFFF\uFDD0-\uFDEF]/u.test(
      String.fromCodePoint(code)
    )
);

const toCharacter = switchCase(isReserved, "\uFFFD", (code) =>
  String.fromCodePoint(code)
);

const REFERENCE = "&(#\\d{1,7}|#[xX][\\da-fA-F]{1,6}|[\\dA-Za-z]{1,31});";

export const REFERENCE_AT = new RegExp(REFERENCE, "y");

const names = new Map(Object.entries(entities));

const parseCode = (radix) => (digits) => Number.parseInt(digits, radix);

// "copy" to "©", undefined when it is not a reference
export const decodeReference = switchCase(
  (reference) => /^#x/i.test(reference),
  pipe(callProp("slice", 2), parseCode(16), toCharacter),
  callProp("startsWith", "#"),
  pipe(callProp("slice", 1), parseCode(10), toCharacter),
  (name) => names.get(name)
);

const ESCAPE_OR_REFERENCE = new RegExp(`\\\\(${ESCAPABLE})|${REFERENCE}`, "g");

// The text of a url, of a title or of the language of a code
export const decodeText = callProp(
  "replace",
  ESCAPE_OR_REFERENCE,
  (source, escaped, reference) =>
    escaped ?? decodeReference(reference) ?? source
);

// Without the spaces around: a non-breaking space is not one
export const trimSpaces = callProp("replace", /^[ \t\n]+|[ \t\n]+$/g, "");

// Two labels are the same whatever their case and their spaces
export const normalizeLabel = pipe(
  trimSpaces,
  callProp("replace", /[ \t\n]+/g, " "),
  callProp("toLowerCase"),
  callProp("toUpperCase")
);
