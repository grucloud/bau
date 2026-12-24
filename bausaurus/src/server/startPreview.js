import { pipe } from "riocuru";
import { preview } from "vite";

import { createBausaurusConfig } from "./bausaurusConfig.js";
import createViteConfig from "./vite.config.js";

export const startPreview = pipe(
  createBausaurusConfig,
  createViteConfig,
  preview
);
