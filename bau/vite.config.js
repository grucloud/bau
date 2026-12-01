import { resolve } from "path";
import { defineConfig } from "vite";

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
    test: {
      browser: {
        // Playwright drives the installed Google Chrome directly,
        // no chromedriver download needed.
        provider: "playwright",
        enabled: true,
        name: "chromium", // browser name is required
        providerOptions: {
          launch: { channel: "chrome" },
        },
      },
    },
  };
});
