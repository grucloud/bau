import assert from "node:assert";
import fs from "node:fs/promises";
import Path from "node:path";
import {
  all,
  assign,
  callProp,
  eq,
  filterOut,
  find,
  get,
  isEmpty,
  isIn,
  map,
  objOf,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import { frontMatter } from "../libs/front-matter/frontMatter.js";
import { readText, resolveIn, resolvePath } from "./files.js";
import { ExcludeFiles } from "./utils.js";

const isMarkdownFile = callProp("endsWith", ".md");

// If a navbar.json is present, use it to filter and order the markdown files.
const readNavBarJson = tryCatch(
  pipe(
    (directory) => [directory, "navbar.json"],
    resolvePath,
    readText,
    JSON.parse
  ),
  () => undefined
);

const findDirent =
  ({ dirents }) =>
  (treeItem) =>
    pipe(
      dirents,
      find(eq(get("name"), treeItem.data.name)),
      // TODO display an error if the name if the navbar.json does not match a file
      unless(isEmpty, (dirent) => ({ dirent, treeItem }))
    );

const orderDirents = ({ navbarData, dirents }) =>
  pipe(
    navbarData,
    get("children", []),
    map(findDirent({ dirents })),
    filterOut(isEmpty)
  );

const getDirEntries = pipe(
  all({
    navbarData: readNavBarJson,
    dirents: (directory) => fs.readdir(directory, { withFileTypes: true }),
  }),
  switchCase(
    get("navbarData"),
    orderDirents,
    pipe(get("dirents"), map(objOf("dirent")))
  )
);

const isIndexFile = get("index");

// The link of a directory is the one of its index page
const linkToIndex = (tree) =>
  pipe(
    tree,
    get("children"),
    find(isIndexFile),
    switchCase(
      isEmpty,
      () => tree,
      ({ data }) => ({ ...tree, data: { ...tree.data, href: data.href } })
    ),
    assign({ children: pipe(get("children"), filterOut(isIndexFile)) })
  );

const directoryToNode =
  ({ directory, baseDoc, pathsNested }) =>
  ({ dirent: { name }, treeItem }) =>
    pipe(
      name,
      resolveIn(directory),
      walkTree({
        baseDoc,
        tree: { children: [], data: { name }, ...treeItem },
        pathsNested: [...pathsNested, name],
      }),
      unless(pipe(get("children"), isEmpty), linkToIndex)
    );

const markdownToNode =
  ({ directory, baseDoc, pathsNested }) =>
  ({ dirent: { name }, treeItem }) =>
    pipe(
      name,
      all({
        frontmatter: pipe(
          resolveIn(directory),
          readText,
          frontMatter,
          get("data")
        ),
        fileName: callProp("replace", ".md", ""),
      }),
      ({ frontmatter, fileName }) => ({
        ...treeItem,
        data: {
          name: frontmatter.title ?? fileName,
          href: Path.join(baseDoc, ...pathsNested, fileName),
        },
      })
    );

// undefined for a file which is not a markdown
const entryToNode = (param) =>
  switchCase(
    pipe(get("dirent"), callProp("isDirectory")),
    directoryToNode(param),
    pipe(get("dirent.name"), isMarkdownFile),
    markdownToNode(param),
    undefined
  );

const walkTree =
  ({ baseDoc, tree = { children: [] }, pathsNested = [] }) =>
  (directory) =>
    pipe(
      directory,
      tap(() => {
        assert(baseDoc);
        assert(tree);
        assert(directory);
      }),
      getDirEntries,
      filterOut(pipe(get("dirent.name"), isIn(ExcludeFiles))),
      map.series(entryToNode({ directory, baseDoc, pathsNested })),
      filterOut(isEmpty),
      (nodes) => ({ ...tree, children: [...tree.children, ...nodes] })
    );

export const buildNavBarTree = ({ baseDoc, rootDir, srcDir }) =>
  pipe(
    [rootDir, srcDir],
    tap(() => {
      assert(rootDir);
      assert(srcDir);
      assert(baseDoc);
    }),
    resolvePath,
    walkTree({ baseDoc })
  );

export const writeNavBarTree = pipe(
  get("navBarTree"),
  tap((navBarTree) => {
    assert(navBarTree);
  }),
  (navBarTree) => `export const navBarTree = ${JSON.stringify(navBarTree)}`
);
