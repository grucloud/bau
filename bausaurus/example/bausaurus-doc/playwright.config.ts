import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 5228);
// Must match `viteConfig.base` in bausaurus.config.js
const BASE_PATH = "/bau/bausaurus/";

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
    baseURL: `http://localhost:${PORT}${BASE_PATH}`,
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
    // bausaurus.config.js reads the port from E2E_PORT
    command: "bausaurus dev",
    url: `http://localhost:${PORT}${BASE_PATH}`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
    // Prevent vite's `server.open` from launching a browser tab
    env: { BROWSER: "none", E2E_PORT: String(PORT) },
  },
});
