import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig(({ command, mode, ssrBuild }) => {
  return {
    build: {
      lib: {
        entry: resolve(__dirname, "bau-css.js"),
        name: "BauCss",
        fileName: "bau-css",
      },
    },
    server: {
      open: true,
    },
    test: {
      environment: "happy-dom",
      include: ["test/**/*.test.js"],
      coverage: {
        // The tests run in Node (happy-dom), where v8 coverage is exact
        provider: "v8",
        include: ["bau-css.js"],
        reporter: ["text", "html", "lcov"],
        // Fail when the coverage drops below 100%
        thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 },
      },
    },
  };
});
