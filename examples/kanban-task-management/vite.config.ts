import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";

const outDir = "../../dist/frontendmentor/kanban-task-management";

// The routes are clean urls (/kanban-task-management/board/roadmap): a static
// host must answer index.html for them. GitHub Pages serves 404.html for an
// unknown path.
const spaFallback = (): Plugin => ({
  name: "spa-fallback",
  apply: "build",
  closeBundle() {
    const dir = resolve(__dirname, outDir);
    copyFileSync(resolve(dir, "index.html"), resolve(dir, "404.html"));
  },
});

export default defineConfig({
  base: "/bau/frontendmentor/kanban-task-management/",
  build: { outDir, emptyOutDir: true },
  server: {
    open: true,
  },
  plugins: [spaFallback()],
});
