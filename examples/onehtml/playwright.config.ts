import { defineConfig } from "@playwright/test";

// No dev server: index.html is opened directly from the disk,
// as a single HTML file is meant to be used.
export default defineConfig({
  testDir: "./e2e",
  // Fail fast instead of hanging: 15s per test, 3 minutes for the whole run
  timeout: 15_000,
  globalTimeout: 3 * 60_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Retry once: an occasional hang of Chrome or vite shows up as "flaky",
  // and the trace of the failed attempt is kept in test-results/
  retries: 1,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: new URL("./", import.meta.url).href,
    trace: "retain-on-failure",
    // Report a stuck page.goto() before the test timeout
    navigationTimeout: 10_000,
  },
  projects: [
    {
      // Playwright's headless Chromium, the version Playwright is tested with.
      // The installed Google Chrome (channel "chrome") sometimes hung in
      // browser.newContext().
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
