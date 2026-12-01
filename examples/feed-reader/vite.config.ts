import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import { feedProxy } from "./server/feedProxy";

const outDir = "../../dist/frontendmentor/feed-reader";

// The routes are clean urls (/feed-reader/all): a static host must answer
// index.html for them. GitHub Pages serves 404.html for an unknown path.
const spaFallback = (): Plugin => ({
  name: "spa-fallback",
  apply: "build",
  closeBundle() {
    const dir = resolve(__dirname, outDir);
    copyFileSync(resolve(dir, "index.html"), resolve(dir, "404.html"));
  },
});

export default defineConfig({
  base: "/bau/frontendmentor/feed-reader/",
  build: { outDir, emptyOutDir: true },
  server: {
    open: true,
  },
  // Serves <base>api/feed?url=... in dev and preview: feeds can't be fetched
  // from the browser because of CORS
  plugins: [feedProxy(), spaFallback()],
});
