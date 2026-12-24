import assert from "node:assert";
import fs from "node:fs/promises";
import Path from "node:path";
import { callProp, map, pipe, prepend, tap } from "riocuru";

const chunkNameToUrl = pipe(callProp("replace", ".md", ""), prepend("/"));

export const pagesHashMapToString = pipe(
  Object.fromEntries,
  map.entries(([chunkName, hash]) => [chunkNameToUrl(chunkName), hash]),
  JSON.stringify
);

export const writePagesHashMap = ({
  site: { rootDir, outDir },
  pageToHashMap,
}) =>
  pipe(
    pageToHashMap,
    tap(() => {
      assert(rootDir);
      assert(outDir);
      assert(pageToHashMap);
    }),
    pagesHashMapToString,
    (hashmap) =>
      fs.writeFile(Path.resolve(rootDir, outDir, "hashmap.json"), hashmap)
  );
