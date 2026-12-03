import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath } from "node:url";
import { frameworks } from "./frameworks.js";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  // The single file components of the Vue implementation
  plugins: [vue()],
  // JSX of the React implementation, compiled by esbuild: no plugin needed
  esbuild: {
    jsx: "automatic",
  },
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
  // Served for the benchmark, run headless: no browser to open
  preview: {
    open: false,
  },
});
