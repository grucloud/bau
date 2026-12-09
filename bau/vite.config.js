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
      // Keep the per-operation CPU timings visible for passing tests.
      silent: false,
      coverage: {
        // Instrumented with istanbul: v8 coverage merges the test files badly
        // in browser mode
        provider: "istanbul",
        include: ["bau.js", "template.js"],
        reporter: ["text", "html", "lcov"],
        // Fail when the coverage drops below 100%
        thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 },
      },
      projects: [
        {
          extends: true,
          test: {
            name: "browser",
            include: ["test/browser/**/*.test.js"],
            browser: {
              // Use the installed Chrome in headless mode.
              provider: playwright({ launchOptions: { channel: "chrome" } }),
              enabled: true,
              headless: true,
              screenshotFailures: false,
              instances: [{ browser: "chromium" }],
            },
          },
        },
        {
          extends: true,
          test: {
            name: "server",
            environment: "node",
            include: ["test/server/**/*.test.js"],
            fileParallelism: false,
            // Keep the timed tests from competing with the browser tests.
            sequence: { groupOrder: 1 },
          },
        },
      ],
    },
  };
});
