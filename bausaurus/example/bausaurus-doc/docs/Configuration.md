---
title: "Configuration"
---

The configuration file is called **bausaurus.config.js**, its content allows to specify how the web site will be generated.

```js
import { App } from "./src/appDoc/App.js";

export default ({ rootDir }) => {
  return {
    docApp: App,
    viteConfig: {
      base: "/",
      build: { outDir: "dist/" },
    },
    site: {
      rootDir,
      srcDir: "docs",
      title: "My super duper website",
      description: "A description of your website",
      keywords: ["Some tags", "My Other Tags"],
      lang: "en",
      favicon: "/my-logo.svg",
      base: "/docs/",
      outDir: "dist/docs",
      hostname: "https://www.example.com",
    },
  };
};
```

## Sitemap

Set `site.hostname` to the origin of your website, such as `https://www.example.com`, and `bausaurus build` writes a `sitemap.xml` next to the main `index.html`. It lists the landing page and all the pages written in markdown, for the search engines.

When the website is not at the root of the domain, keep the path in `viteConfig.base`, not in `hostname`.

Without a `hostname`, there is no sitemap.
