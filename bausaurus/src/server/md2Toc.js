import slugify from "@sindresorhus/slugify";
import { toString } from "mdast-util-to-string";
import remarkParse from "remark-parse";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  get,
  gt,
  gte,
  identity,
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

// Where the node goes: after the current one, below it, or in a node above
const findParent = switchCase(
  gt(get("node.level"), get("nodeCurrent.level")),
  assign({
    parents: ({ parents, parentNode }) => [...parents, parentNode],
    parentNode: get("nodeCurrent"),
  }),
  gt(get("nodeCurrent.level"), get("node.level")),
  assign({
    parentNode: ({ parents, node }) => parents[node.level - 1],
    parents: ({ parents, node }) => parents.slice(0, node.level - 1),
  }),
  identity
);

const addHeading = ({ state, heading }) =>
  pipe(
    state,
    assign({ node: () => ({ ...heading, children: [] }) }),
    findParent,
    tap(({ parentNode, node }) => {
      parentNode.children.push(node);
    }),
    assign({ nodeCurrent: get("node") })
  );

// The root is also the first current node, of the level of the first headings
const createState = pipe(
  () => ({ children: [] }),
  (tree) => ({
    tree,
    parents: [tree],
    parentNode: tree,
    nodeCurrent: { level: 2, children: tree.children },
  })
);

const toTree = pipe(
  reduce((state, heading) => addHeading({ state, heading }), createState),
  get("tree")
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
