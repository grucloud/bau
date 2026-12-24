import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, it } from "node:test";
import { map, pipe, tap } from "riocuru";

import { createSitemap, writeSitemap } from "../src/server/sitemap.js";

const HOSTNAME = "https://www.example.com";

const site = { rootDir: undefined };

const inSite = (name) => path.join(site.rootDir, name);

const createConfig = ({ hostname, build }) => ({
  site: { rootDir: site.rootDir, hostname },
  viteConfig: { base: "/", build },
  pageToHashMap: new Map([["docs/Install.md", "abcd"]]),
});

const readText = (name) => fs.readFile(inSite(name), "utf-8");

const checkSitemap = (sitemap) => assert.match(sitemap, /\/docs\/Install</);

const makeTempDir = (prefix) => fs.mkdtemp(prefix);

const makeDirInSite = (name) => fs.mkdir(inSite(name));

const listDir = (name) => fs.readdir(inSite(name));

describe("createSitemap", () => {
  it("lists the landing page, then the sorted pages", () =>
    pipe(
      {
        hostname: HOSTNAME,
        base: "/",
        pageNames: ["docs/b/index.md", "docs/index.md", "docs/a.md"],
      },
      createSitemap,
      tap((sitemap) => {
        assert.equal(
          sitemap,
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.example.com/</loc></url>
  <url><loc>https://www.example.com/docs/</loc></url>
  <url><loc>https://www.example.com/docs/a</loc></url>
  <url><loc>https://www.example.com/docs/b/</loc></url>
</urlset>
`
        );
      })
    ));

  it("keeps the base of the website", () =>
    pipe(
      {
        hostname: "https://www.example.com/",
        base: "/my/site/",
        pageNames: ["my/site/docs/a.md"],
      },
      createSitemap,
      tap((sitemap) => {
        assert.match(sitemap, /<loc>[^<]*\.com\/my\/site\/<\/loc>/);
        assert.match(sitemap, /<loc>[^<]*\.com\/my\/site\/docs\/a<\/loc>/);
      })
    ));

  it("escapes the names of the pages", () =>
    pipe(
      {
        hostname: HOSTNAME,
        base: "/",
        pageNames: ["docs/Q & A.md", "docs/myindex.md"],
      },
      createSitemap,
      tap((sitemap) => {
        assert.match(sitemap, /\/docs\/Q%20&amp;%20A<\/loc>/);
        assert.match(sitemap, /\/docs\/myindex<\/loc>/);
      })
    ));
});

describe("writeSitemap", () => {
  beforeEach(
    pipe(
      () => path.join(os.tmpdir(), "sitemap-"),
      makeTempDir,
      tap((rootDir) => {
        site.rootDir = rootDir;
      }),
      () => ["out", "dist"],
      map(makeDirInSite)
    )
  );

  afterEach(() => fs.rm(site.rootDir, { recursive: true }));

  it("writes in the default output directory of vite", () =>
    pipe(
      { hostname: HOSTNAME },
      createConfig,
      writeSitemap,
      () => "dist/sitemap.xml",
      readText,
      checkSitemap
    ));

  it("writes in the output directory of the configuration", () =>
    pipe(
      { hostname: HOSTNAME, build: { outDir: "out" } },
      createConfig,
      writeSitemap,
      () => "out/sitemap.xml",
      readText,
      checkSitemap
    ));

  it("writes nothing without a hostname", () =>
    pipe(
      {},
      createConfig,
      writeSitemap,
      () => "dist",
      listDir,
      tap((files) => {
        assert.deepEqual(files, []);
      })
    ));
});
