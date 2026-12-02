import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 5186);
// Must match `base` in vite.config.js
const BASE_PATH = "/bau/bau-ui/";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}${BASE_PATH}`,
    trace: "retain-on-failure",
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
  webServer: {
    command: `vite --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}${BASE_PATH}`,
    reuseExistingServer: !process.env.CI,
    // Prevent vite's `server.open` from launching a browser tab
    env: { BROWSER: "none" },
  },
});
