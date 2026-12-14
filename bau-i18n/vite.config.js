import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "bau-i18n.js"),
      name: "BauI18n",
      fileName: "bau-i18n",
    },
  },
  test: {
    include: ["test/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["bau-i18n.js"],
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
