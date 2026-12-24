import assert from "node:assert/strict";

import {
  all,
  assign,
  callProp,
  eq,
  get,
  isEmpty,
  pipe,
  switchCase,
} from "riocuru";

import { load } from "@grucloud/yaml";

// ---, the data, then --- or the end of the text
const FRONT_MATTER =
  /^---(?!-)(?<language>[^\n]*)(?<data>[^]*?)(?:\n---\r?\n?(?<content>[^]*)|$)/;

const parsers = { "": load, yaml: load, yml: load, json: JSON.parse };

const failLanguage = ({ language }) =>
  assert.fail(`front matter: the language ${language} is not supported`);

const isOnlyComments = pipe(
  get("data"),
  callProp("replace", /^\s*#[^\n]+/gm, ""),
  callProp("trim"),
  isEmpty
);

const parseData = switchCase(
  isOnlyComments,
  () => ({}),
  ({ parser }) => Object.hasOwn(parsers, parser),
  ({ parser, data }) => parsers[parser](data),
  failLanguage
);

const readGroups = (text) => ({ text, ...text.match(FRONT_MATTER)?.groups });

const toResult = pipe(
  assign({
    parser: pipe(get("language"), callProp("trim"), callProp("toLowerCase")),
  }),
  all({
    data: (groups) => parseData(groups) ?? {},
    content: get("content", ""),
  })
);

// frontMatter(text) => the data at the start of the text, and the text after it
export const frontMatter = pipe(
  callProp("replace", /^\uFEFF/, ""),
  readGroups,
  switchCase(
    eq(get("data"), undefined),
    all({ data: () => ({}), content: get("text") }),
    toResult
  )
);
