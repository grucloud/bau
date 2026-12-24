import virtual from "@rollup/plugin-virtual";
import { defaultsDeep, pipe } from "riocuru";
import { defineConfig } from "vite";

import bausaurusPlugin from "./vite-plugin-bausaurus.js";
import { findMarkdownInputs } from "./utils.js";
import { writeNavBarTree } from "./navBarTree.js";

const createConfig = (config) => (inputs) => ({
  root: config.site.rootDir,
  preview: {
    port: 8080,
    open: true,
  },
  optimizeDeps: {
    include: ["@grucloud/bau"],
  },
  server: {
    open: true,
  },
  build: {
    // TODO false for now
    minify: false,
    rollupOptions: {
      preserveEntrySignatures: "allow-extension",
      input: {
        ...inputs,
        index: "./index.html",
        docAppEntry: "./src/appDoc/docAppEntry.js",
        navBarTree: "./src/appDoc/navBarTree.js",
      },
      // hashRE and the router expect a hash without "-", which the default has
      output: { hashCharacters: "hex" },
    },
  },
  plugins: [
    virtual({
      "./src/appDoc/navBarTree.js": writeNavBarTree(config),
    }),
    bausaurusPlugin(config),
  ],
});

export default defineConfig((config) =>
  pipe(
    config,
    findMarkdownInputs,
    createConfig(config),
    defaultsDeep(config.viteConfig)
  )
);
