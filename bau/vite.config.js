import { resolve } from "path";
import { defineConfig } from "vite";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig(({ command, mode, ssrBuild }) => {
  return {
    build: {
      lib: {
        entry: resolve(__dirname, "bau.js"),
        name: "Bau",
        fileName: "bau",
      },
    },
    server: {
      open: true,
    },
    optimizeDeps: {
      // Pre-bundle the coverage runtime, otherwise vite reloads the tests
      // when it discovers it
      include: ["@vitest/coverage-istanbul"],
    },
    test: {
      coverage: {
        // Instrumented with istanbul: v8 coverage merges the test files badly
        // in browser mode
        provider: "istanbul",
        include: ["bau.js"],
        reporter: ["text", "html", "lcov"],
        // Fail when the coverage drops below 80%
        thresholds: { statements: 80, branches: 80, functions: 80, lines: 80 },
      },
      browser: {
        // Playwright drives the installed Google Chrome directly,
        // no chromedriver download needed.
        provider: playwright({ launchOptions: { channel: "chrome" } }),
        enabled: true,
        instances: [{ browser: "chromium" }],
      },
    },
  };
});
