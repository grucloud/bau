import { callProp, get, pipe, prepend } from "riocuru";

// https://datatracker.ietf.org/doc/html/rfc2396
const INVALID_CHAR_REGEX = /[\u0000-\u001F"#$&*+,:;<=>?[\]^`{|}\u007F]/g;
const DRIVE_LETTER_REGEX = /^[a-z]:/i;

// A `:` is only allowed as part of a windows drive letter (ex: C:\foo)
// Otherwise, avoid them because they can refer to NTFS alternate data streams.
export const sanitizeFileName = (name) =>
  pipe(
    name,
    callProp("match", DRIVE_LETTER_REGEX),
    get("[0]", ""),
    (driveLetter) =>
      pipe(
        name,
        callProp("slice", driveLetter.length),
        callProp("replace", INVALID_CHAR_REGEX, "_"),
        prepend(driveLetter)
      )
  );
