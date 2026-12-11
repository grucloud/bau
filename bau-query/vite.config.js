import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "bau-query.js"),
      name: "BauQuery",
      fileName: "bau-query",
    },
  },
  test: {
    environment: "happy-dom",
    include: ["test/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["bau-query.js", "query.js", "mutation.js"],
      reporter: ["text", "html", "lcov"],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
});
