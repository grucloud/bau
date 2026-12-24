import slugify from "@sindresorhus/slugify";
import { toString } from "mdast-util-to-string";
import remarkParse from "remark-parse";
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
import { unified } from "unified";
import { visit } from "unist-util-visit";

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

const findHeadings = pipe(
  (tree) => ({ tree, headings: [] }),
  tap(({ tree, headings }) => {
    visit(tree, "heading", (heading) => {
      headings.push(heading);
    });
  }),
  get("headings")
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
  (contentMd) => unified().use(remarkParse).parse(contentMd),
  findHeadings,
  map(
    all({
      value: toHtml,
      id: pipe((heading) => toString(heading), slugify),
      level: get("depth"),
    })
  ),
  // The headings of level 1 are titles and not included in the TOC
  filter(and(get("value"), gte(get("level"), 2))),
  toTree
);
