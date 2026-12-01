import { defineConfig } from "vite";
import { feedProxy } from "./server/feedProxy";

export default defineConfig({
  base: "/bau/frontendmentor/feed-reader/",
  build: { outDir: "../../dist/frontendmentor/feed-reader" },
  server: {
    open: true,
  },
  // Serves <base>api/feed?url=... in dev and preview: feeds can't be fetched
  // from the browser because of CORS
  plugins: [feedProxy()],
});
