import assert from "node:assert";
import fs from "node:fs/promises";
import Path from "node:path";
import {
  and,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  isIn,
  map,
  or,
  pipe,
  switchCase,
  tap,
  unless,
} from "riocuru";

import { joinPath, makeDirectory, resolvePath } from "./files.js";

// TODO should read from .gitignore
export const ExcludeFiles = [
  "node_modules",
  ".git",
  ".DS_Store",
  "coverage",
  "dist",
  "build",
  "public",
  ".vscode",
];

export const isMarkdownPageChunk = and(
  eq(get("type"), "chunk"),
  get("isEntry"),
  pipe(get("facadeModuleId", ""), callProp("endsWith", ".md"))
);

const isMarkdownFile = pipe(get("name"), callProp("endsWith", ".md"));

const readDirectory = (directory) =>
  fs.readdir(directory, { withFileTypes: true });

const listMarkdownFiles = (directory) =>
  pipe(
    directory,
    readDirectory,
    filterOut(pipe(get("name"), isIn(ExcludeFiles))),
    filter(or(callProp("isDirectory"), isMarkdownFile)),
    flatMap(
      switchCase(
        callProp("isDirectory"),
        pipe(({ name }) => Path.resolve(directory, name), listMarkdownFiles),
        ({ name }) => [Path.resolve(directory, name)]
      )
    )
  );

// The inputs of Vite: the path of each page by its name, such as docs/Install.md
export const findMarkdownInputs = ({ site: { rootDir, srcDir, base } }) =>
  pipe(
    [rootDir, srcDir],
    tap(() => {
      assert(rootDir);
      assert(srcDir);
      assert(base);
    }),
    resolvePath,
    (directory) =>
      pipe(
        directory,
        listMarkdownFiles,
        map((path) => [path.replace(`${directory}/`, base.slice(1)), path])
      ),
    Object.fromEntries
  );

export const createOutputDir = tap(
  pipe(
    get("site"),
    tap(({ rootDir, outDir }) => {
      assert(rootDir);
      assert(outDir);
    }),
    ({ rootDir, outDir }) => [rootDir, outDir],
    joinPath,
    makeDirectory
  )
);

export const filenameToHref = (site) =>
  pipe(
    tap((filename) => {
      assert(filename);
      assert(site.rootDir);
      assert(site.srcDir);
    }),
    unless(
      callProp("startsWith", site.base), // Dev mode
      (filename) =>
        Path.join(
          site.baseDoc,
          filename.replace(Path.resolve(site.rootDir, site.srcDir), "")
        )
    ),
    callProp("replace", ".md", "")
  );
