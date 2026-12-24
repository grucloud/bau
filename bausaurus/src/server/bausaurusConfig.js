import assert from "node:assert";
import path from "node:path";
import { assign, callProp, defaultsDeep, get, pipe, set, tap } from "riocuru";

import { buildNavBarTree } from "./navBarTree.js";

const importConfig = (rootDir) =>
  import(path.resolve(rootDir, "bausaurus.config.js"));

export const createBausaurusConfig = ({ rootDir }) =>
  pipe(
    rootDir,
    tap(() => {
      assert(rootDir);
    }),
    importConfig,
    callProp("default", { rootDir }),
    defaultsDeep({
      rootDir,
      pageToHashMap: new Map(),
      viteConfig: { base: "/" },
    }),
    set(
      "site.base",
      ({ viteConfig, site }) => `${viteConfig.base}${site.baseDoc}`
    ),
    assign({ navBarTree: pipe(get("site"), buildNavBarTree) })
  );
