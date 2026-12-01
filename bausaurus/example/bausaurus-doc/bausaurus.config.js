import { App } from "./src/appDoc/App.js";

export default ({ rootDir }) => {
  return {
    docApp: App,
    viteConfig: {
      base: "/bau/bausaurus/",
      build: { outDir: "../../../dist/bausaurus" },
      // The e2e tests start the dev server on their own port
      ...(process.env.E2E_PORT && {
        server: { port: Number(process.env.E2E_PORT), strictPort: true },
      }),
    },
    site: {
      rootDir,
      favicon: "/grucloud.svg",
      baseDoc: "docs/",
      outDir: "../../../dist/bausaurus/docs",
      srcDir: "docs",
      title: "Bausaurus",
      description: "SSG built with Bau",
      keywords: ["SSG", "Static Site Generation"],
      lang: "en",
    },
  };
};
