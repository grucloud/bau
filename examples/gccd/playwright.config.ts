import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 5227);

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
    baseURL: `http://localhost:${PORT}/`,
    trace: "retain-on-failure",
    // Report a stuck page.goto() before the test timeout
    navigationTimeout: 10_000,
  },
  projects: [
    {
      // Playwright's headless Chromium, the version Playwright is tested with
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: {
    // The app with the mock of the API
    command: `vite --mode mock --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
    // Prevent vite's `server.open` from launching a browser tab
    env: { BROWSER: "none" },
  },
});
