import { callProp, keys, pipe } from "riocuru";

import { groups, letters } from "./letters.js";

const transcriptions = new Map([
  ...Object.entries(letters).flatMap(([latin, chars]) =>
    [...chars].map((char) => [char, latin])
  ),
  ...Object.entries(groups),
]);

// A group of letters before a letter alone
const LETTERS = pipe(
  groups,
  keys,
  callProp("join", "|"),
  (names) => new RegExp(`${names}|.`, "gsu")
);

const transcribe = callProp(
  "replace",
  LETTERS,
  (chars) => transcriptions.get(chars) ?? chars
);

const removeAccents = pipe(
  callProp("normalize", "NFD"),
  callProp("replace", /\p{Diacritic}/gu, ""),
  callProp("normalize")
);

// "fooBar" to "foo Bar", but not the plural of an acronym, such as "APIs"
const separateWords = pipe(
  callProp("replace", /([A-Z]{2,})(\d+)/g, "$1 $2"),
  callProp("replace", /([a-z\d]+)([A-Z]{2,})/g, "$1 $2"),
  callProp("replace", /([a-z\d])([A-Z])/g, "$1 $2"),
  callProp("replace", /([A-Z]+)([A-Z][a-rt-z\d]+)/g, "$1 $2")
);

// "don't" to "dont"
const joinContractions = callProp(
  "replace",
  /([a-z\d]+)'([ts])(\s|$)/g,
  "$1$2$3"
);

export const slugify = pipe(
  callProp("normalize"),
  // An emoji of a digit is this digit
  callProp("replace", /[\uFE0F\u20E3]/g, ""),
  transcribe,
  removeAccents,
  separateWords,
  callProp("toLowerCase"),
  joinContractions,
  callProp("replace", /[^a-z\d]+/g, "-"),
  callProp("replace", /^-|-$/g, "")
);
