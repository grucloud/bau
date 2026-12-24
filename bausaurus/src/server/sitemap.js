import fs from "node:fs/promises";
import Path from "node:path";
import {
  all,
  append,
  callProp,
  get,
  map,
  pipe,
  prepend,
  tap,
  when,
} from "riocuru";

// "docs/Install.md" is served at "docs/Install", and "docs/index.md" at "docs/"
const pageNameToPath = pipe(
  callProp("replace", /\.md$/, ""),
  callProp("replace", /(^|\/)index$/, "$1"),
  prepend("/")
);

const toUrl = (hostname) => (path) => new URL(path, hostname).href;

const toEntry = pipe(
  callProp("replaceAll", "&", "&amp;"),
  prepend("  <url><loc>"),
  append("</loc></url>")
);

const toXml = (entries) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

// The landing page, then the pages written in markdown
export const createSitemap = ({ hostname, base, pageNames }) =>
  pipe(
    pageNames,
    map(pageNameToPath),
    callProp("toSorted"),
    prepend([base]),
    map(pipe(toUrl(hostname), toEntry)),
    callProp("join", "\n"),
    toXml
  );

// Next to the index.html written by Vite
const toSitemapPath = pipe(
  all({
    rootDir: get("site.rootDir"),
    outDir: get("viteConfig.build.outDir", "dist"),
  }),
  ({ rootDir, outDir }) => Path.resolve(rootDir, outDir, "sitemap.xml")
);

const configToSitemap = pipe(
  all({
    hostname: get("site.hostname"),
    base: get("viteConfig.base"),
    pageNames: ({ pageToHashMap }) => [...pageToHashMap.keys()],
  }),
  createSitemap
);

// A sitemap has absolute urls: the hostname is required
export const writeSitemap = when(
  get("site.hostname"),
  tap(
    pipe(
      all({ path: toSitemapPath, sitemap: configToSitemap }),
      ({ path, sitemap }) => fs.writeFile(path, sitemap)
    )
  )
);
