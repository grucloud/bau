import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { frameworks } from "./frameworks.js";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    modulePreload: { polyfill: true },
    rollupOptions: {
      // The home page, and a page for each framework
      input: {
        index: `${root}index.html`,
        ...Object.fromEntries(
          frameworks.map(({ name }) => [
            name,
            `${root}frameworks/${name}/index.html`,
          ])
        ),
      },
    },
  },
  server: {
    open: true,
  },
});
