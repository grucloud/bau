import { defineConfig } from "vite";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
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
      // The components; not the examples, the tests, the re-exports, or the
      // login page, a placeholder
      include: ["**/*.js"],
      exclude: [
        "examples/**",
        "test/**",
        "vite.config.js",
        "**/index.js",
        "pages/**",
      ],
      reporter: ["text", "html", "lcov"],
      // Fail when the coverage drops below 100%
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
    include: ["test/**/*.test.js"],
    // One file at a time: the files run in iframes of the same browser, which
    // share the keyboard focus
    fileParallelism: false,
    browser: {
      // Keyboard, focus, popovers and dialogs need a real browser: Playwright
      // drives the installed Google Chrome
      provider: playwright({ launchOptions: { channel: "chrome" } }),
      enabled: true,
      headless: true,
      screenshotFailures: false,
      instances: [{ browser: "chromium" }],
    },
  },
});
