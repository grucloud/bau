import { get, pipe, tap } from "riocuru";
import { build } from "vite";

import { createBausaurusConfig } from "./bausaurusConfig.js";
import createViteConfig from "./vite.config.js";
import { renderPages } from "./renderPage.js";
import { writePagesHashMap } from "./pagesHashMap.js";
import { createOutputDir } from "./utils.js";

const buildSite = (bausaurusConfig) =>
  pipe(
    bausaurusConfig,
    createViteConfig,
    build,
    get("output"),
    renderPages(bausaurusConfig),
    tap(() => writePagesHashMap(bausaurusConfig))
  );

export const buildProd = pipe(
  createBausaurusConfig,
  createOutputDir,
  buildSite
);
