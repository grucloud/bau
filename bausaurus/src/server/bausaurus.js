#!/usr/bin/env node
import { run } from "@grucloud/commander";
import { get, pipe } from "riocuru";

import pkg from "../../package.json" with { type: "json" };
import { buildDev } from "./buildDev.js";
import { buildProd } from "./buildProd.js";
import { startPreview } from "./startPreview.js";

const program = {
  name: "bausaurus",
  version: pkg.version,
  options: [
    {
      flags: "--root-dir <directory>",
      description:
        "The root directory, where your bausaurus.config.js is located",
      default: process.cwd(),
    },
  ],
  commands: [
    {
      name: "dev",
      description: "Start a development environment",
      run: pipe(get("programOptions"), buildDev),
    },
    {
      name: "build",
      description: "Build the static website from the markdown files",
      run: pipe(get("programOptions"), buildProd),
    },
    {
      name: "preview",
      description: "Preview the production build",
      run: pipe(get("programOptions"), startPreview),
    },
  ],
};

run(program)(process.argv);
