import {
  all,
  and,
  append,
  callProp,
  eq,
  filter,
  get,
  gte,
  identity,
  last,
  lt,
  map,
  pipe,
  prepend,
  reduce,
  switchCase,
  tap,
} from "riocuru";

import { findNodes, parseMarkdown, toText } from "../libs/markdown/markdown.js";
import { slugify } from "../libs/slugify/slugify.js";

const wrapWithTag = (tagName) =>
  pipe(prepend(`<${tagName}>`), append(`</${tagName}>`));

const toHtml = pipe(
  get("children"),
  map(
    switchCase(
      eq(get("type"), "inlineCode"),
      pipe(get("value"), wrapWithTag("code")),
      get("value")
    )
  ),
  callProp("join", " ")
);

// path: the last heading and the ones above it, from the root of the tree.
// A heading goes below the last one of a lower level: levels may be skipped.
const addHeading = ({ path, heading }) =>
  pipe(
    path,
    filter(lt(get("level"), heading.level)),
    all({ parents: identity, node: () => ({ ...heading, children: [] }) }),
    tap(({ parents, node }) => {
      last(parents).children.push(node);
    }),
    ({ parents, node }) => [...parents, node]
  );

const toTree = pipe(
  reduce(
    (path, heading) => addHeading({ path, heading }),
    () => [{ level: 1, children: [] }]
  ),
  ([{ children }]) => ({ children })
);

export const md2Toc = pipe(
  get("contentMd"),
  // The titles are without the links of GitHub
  parseMarkdown({ gfm: false }),
  findNodes("heading"),
  map(
    all({
      value: toHtml,
      id: pipe(get("children"), toText, slugify),
      level: get("depth"),
    })
  ),
  // The headings of level 1 are titles and not included in the TOC
  filter(and(get("value"), gte(get("level"), 2))),
  toTree
);
