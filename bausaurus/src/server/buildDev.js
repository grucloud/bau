import { callProp, pipe } from "riocuru";
import { createServer } from "vite";

import { createBausaurusConfig } from "./bausaurusConfig.js";
import createViteConfig from "./vite.config.js";

export const buildDev = pipe(
  createBausaurusConfig,
  createViteConfig,
  createServer,
  callProp("listen")
);
