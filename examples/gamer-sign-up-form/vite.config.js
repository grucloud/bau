import { defineConfig } from "vite";

export default defineConfig(({ command, mode, ssrBuild }) => {
  return {
    base: "/bau/frontendmentor/gamer-sign-up-form/",
    build: { outDir: "../../dist/frontendmentor/gamer-sign-up-form" },
    server: {
      open: true,
    },
  };
});
