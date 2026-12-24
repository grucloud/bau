import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { promisify } from "node:util";
import { callProp, forEach, isIn, map, not, pipe, size, tap } from "riocuru";

const command = path.resolve(import.meta.dirname, "../src/server/bausaurus.js");

const templateDir = path.resolve(
  import.meta.dirname,
  "../example/bausaurus-template"
);

// Enough pages to find a "-" in one of their hashes, when they may have one
const PAGE_COUNT = 60;

const HOSTNAME = "https://www.example.com";

const site = { rootDir: undefined };

const inSite = (name) => path.join(site.rootDir, name);

const readText = (name) => fs.readFile(inSite(name), "utf-8");

const makeTempDir = (prefix) => fs.mkdtemp(prefix);

const realPath = (directory) => fs.realpath(directory);

const createSiteDir = pipe(
  () => path.join(os.tmpdir(), "bausaurus-"),
  makeTempDir,
  realPath,
  tap((rootDir) => {
    site.rootDir = rootDir;
  })
);

const isSource = pipe(
  (...[source]) => path.basename(source),
  not(isIn(["node_modules", "dist"]))
);

const copyTemplate = () =>
  fs.cp(templateDir, site.rootDir, { recursive: true, filter: isSource });

const linkNodeModules = () =>
  fs.symlink(path.join(templateDir, "node_modules"), inSite("node_modules"));

const writePage = (index) =>
  fs.writeFile(
    inSite(`docs/Page${index}.md`),
    `---\ntitle: Page ${index}\n---\n\n# Page ${index}\n`
  );

const writePages = pipe(
  () => Array.from({ length: PAGE_COUNT }, (...[, index]) => index),
  map((index) => writePage(index))
);

const setHostname = pipe(
  () => "bausaurus.config.js",
  readText,
  callProp("replace", "site: {", `site: { hostname: "${HOSTNAME}",`),
  (config) => fs.writeFile(inSite("bausaurus.config.js"), config)
);

const build = () =>
  promisify(execFile)(process.execPath, [command, "build"], {
    cwd: site.rootDir,
  });

describe("bausaurus build", () => {
  // A copy of the template, with more pages
  before(
    pipe(
      createSiteDir,
      copyTemplate,
      linkNodeModules,
      writePages,
      setHostname,
      build
    )
  );

  after(() => fs.rm(site.rootDir, { recursive: true, force: true }));

  it("writes the html of every page", () =>
    pipe(
      "dist/docs/Page7.html",
      readText,
      tap((html) => {
        assert.match(html, /<title>Page 7/);
      })
    ));

  it("lists the pages in the sitemap", () =>
    pipe(
      "dist/sitemap.xml",
      readText,
      tap((sitemap) => {
        // The landing page and docs/index.md
        assert.equal(sitemap.match(/<loc>/g).length, PAGE_COUNT + 2);
        assert.match(sitemap, /<loc>https:\/\/www\.example\.com\/<\/loc>/);
        assert.match(sitemap, /<loc>[^<]*\.com\/docs\/<\/loc>/);
        assert.match(sitemap, /<loc>[^<]*\.com\/docs\/Page7<\/loc>/);
      })
    ));

  it("gives the hash of every page to the router", () =>
    pipe(
      "dist/docs/hashmap.json",
      readText,
      JSON.parse,
      tap((hashMap) => {
        assert.equal(size(hashMap), PAGE_COUNT + 1);
      }),
      // The url of the router, see bausaurus-core/router.js
      forEach((hash, pathname) =>
        fs.access(inSite(`dist/assets${pathname}.md-${hash}.js`))
      )
    ));
});
