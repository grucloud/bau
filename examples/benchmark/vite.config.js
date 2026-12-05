import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import angular from "@analogjs/vite-plugin-angular";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import solid from "@solidjs/vite-plugin";
import { fileURLToPath } from "node:url";
import { frameworks } from "./frameworks.js";

const root = fileURLToPath(new URL(".", import.meta.url));

// The Angular plugin, its transforms limited to the Angular implementation
// and the Angular packages: in the dev server, it breaks the other scripts
const isAngular = (id) =>
  id.includes("/frameworks/angular/") || id.includes("/@angular/");
const angularOnly = (plugins) =>
  plugins.flat().map((plugin) => {
    const { transform } = plugin;
    if (!transform) return plugin;
    const handler = typeof transform === "function" ? transform : transform.handler;
    const filtered = function (code, id, ...rest) {
      return isAngular(id) ? handler.call(this, code, id, ...rest) : undefined;
    };
    return {
      ...plugin,
      transform:
        typeof transform === "function"
          ? filtered
          : { ...transform, handler: filtered },
    };
  });

export default defineConfig({
  // The single file components of the Vue and Svelte implementations, the
  // JSX of Solid, and the Angular one compiled ahead of time, as the Angular CLI
  plugins: [
    ...angularOnly(
      angular({
        tsconfig: `${root}frameworks/angular/tsconfig.json`,
        workspaceRoot: root,
      })
    ),
    // Its JSX only, not React's: the options of js-framework-benchmark
    solid({
      include: /\/frameworks\/solid\//,
      solid: { omitNestedClosingTags: true },
    }),
    vue(),
    svelte({
      // The rows of js-framework-benchmark: links without href, as the
      // other implementations. Its accessibility warnings are left out.
      onwarn: (warning, handler) =>
        warning.code.startsWith("a11y") || handler(warning),
    }),
  ],
  // JSX of the React implementation, compiled by Oxc: no plugin needed
  oxc: {
    jsx: { runtime: "automatic" },
  },
  // The import the JSX compiles to is not seen by the scan of the
  // dependencies: found once the React page loads, it is optimized then, and
  // vite reloads every page open, the page of another framework under test
  optimizeDeps: {
    include: ["react/jsx-dev-runtime"],
  },
  build: {
    modulePreload: { polyfill: true },
    rolldownOptions: {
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
