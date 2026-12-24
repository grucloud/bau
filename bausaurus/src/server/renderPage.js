import assert from "node:assert";
import createContext from "@grucloud/bausaurus-core/context.js";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  get,
  map,
  pipe,
  switchCase,
  tap,
} from "riocuru";

import { joinPath, makeParentDirectory, readText, writeText } from "./files.js";
import { processMarkdownContent } from "./markdown.js";
import createJSDOM from "./jsdom.js";
import { navBarTreeToBreadcrumbs } from "./breadcrumbs.js";
import { navBarTreeToPaginationNav } from "./paginationNav.js";
import {
  extractCSS,
  inferCssFileName,
  writeExtractedCss,
} from "./cssExtract.js";
import { isMarkdownPageChunk } from "./utils.js";

export const isOutput = (name) =>
  and(eq(get("type"), "chunk"), eq(get("name"), name));

export const isOutputCss = and(
  eq(get("type"), "asset"),
  pipe(get("name", ""), callProp("endsWith", ".css"))
);

export const renderPages = (config) => (output) =>
  pipe(
    output,
    tap(() => {
      assert(config);
      assert(output);
    }),
    all({
      config: () => config,
      appChunks: filter(isOutput("docAppEntry")),
      cssChunks: filter(isOutputCss),
    }),
    (renderParam) =>
      pipe(output, filter(isMarkdownPageChunk), map(renderPage(renderParam)))
  );

// This will fill the head of the document with the style
const renderDocApp = ({ context, config, page }) =>
  pipe(
    context,
    config.docApp,
    ({ DocApp }) =>
      DocApp({
        navBarTree: config.navBarTree,
        contentHtml: page.contentHtml,
        toc: page.toc,
        breadcrumbs: page.breadcrumbs,
        paginationNav: page.paginationNav,
      }),
    get("outerHTML")
  );

const toStylesheet = ({ fileName }) =>
  `<link rel="stylesheet" href="/${fileName}">`;

const toScript =
  ({ base }) =>
  ({ fileName }) =>
    `<script type="module" src="${base}${fileName}"></script>`;

const toKeywords = switchCase(
  get("keywords"),
  ({ keywords }) => `<meta name="keywords" content="${keywords.join(",")}" />`,
  ""
);

const toFavicon = switchCase(
  get("favicon"),
  ({ favicon }) => `<link rel="icon" href="${favicon}">`,
  ""
);

const joinTags = (toTag) => pipe(map(toTag), callProp("join", "\n"));

const createTags = ({ config: { site, viteConfig }, appChunks, cssChunks }) =>
  all({
    keywords: () => toKeywords(site),
    favicon: () => toFavicon(site),
    stylesheets: () => pipe(cssChunks, joinTags(toStylesheet)),
    scripts: () => pipe(appChunks, joinTags(toScript(viteConfig))),
  });

const toHtml = ({ site, head, tags, cssFilename, body }) => `<!DOCTYPE html>
<html lang="${site.lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="generator" content="Bausaurus">
    <title>${head.title}</title>
    <meta name="og:title" content="${head.title}" />
    <meta name="description" content="${head.description}">
    <meta name="og:description" content="${head.description}">
    ${tags.keywords}
    <meta name="twitter:card" content="summary_large_image" />
    ${tags.favicon}
    ${tags.stylesheets}
    <link rel="stylesheet" href="${site.base}${cssFilename}">
    ${tags.scripts}
  </head>
  <body>
    <div id="app">${body}</div>
    <script>__BAUSAURUS_SITE_DATA__ = {prod:true}</script>
  </body>
</html>`;

// The title and the description of the page, from its frontmatter
const createHead = (site) =>
  pipe(
    get("page.frontmatter"),
    all({
      title: switchCase(
        get("title"),
        ({ title }) => `${title} | ${site.title}`,
        () => site.title
      ),
      description: switchCase(
        get("description"),
        get("description"),
        () => site.description
      ),
    })
  );

const createPageContext = ({ dom, config: { viteConfig } }) =>
  createContext({ window: dom.window, config: { base: viteConfig.base } });

const readPage = ({ dom, context, config, filename }) =>
  pipe(
    filename,
    readText,
    (code) => ({ filename, code }),
    processMarkdownContent({ dom, context }),
    assign({
      site: () => config.site,
      navBarTree: () => config.navBarTree,
    }),
    assign({
      breadcrumbs: navBarTreeToBreadcrumbs,
      paginationNav: navBarTreeToPaginationNav,
    }),
    tap(({ contentHtml, toc, breadcrumbs }) => {
      assert(contentHtml);
      assert(toc);
      assert(breadcrumbs);
    })
  );

// "docs/Install.md" to "Install.html"
const toHtmlFileName = pipe(
  all({ name: get("name"), prefix: ({ base }) => base.slice(1) }),
  ({ name, prefix }) => name.replace(prefix, ""),
  callProp("replace", ".md", ""),
  append(".html")
);

const writeHtml = ({ config: { rootDir, site }, name, html }) =>
  pipe(
    site,
    all({ base: get("base"), name: () => name }),
    toHtmlFileName,
    (fileName) => [rootDir, site.outDir, fileName],
    joinPath,
    tap(makeParentDirectory),
    writeText(html)
  );

export const renderPage =
  ({ config, appChunks, cssChunks }) =>
  ({ name, facadeModuleId }) =>
    pipe(
      { config, name, filename: facadeModuleId },
      tap(() => {
        assert(config.docApp);
        assert(config.navBarTree);
        assert(config.site.srcDir);
        assert(config.site.outDir);
        assert(config.site.base);
        assert(facadeModuleId);
      }),
      assign({ dom: createJSDOM }),
      assign({ context: createPageContext }),
      assign({ page: readPage }),
      assign({ body: renderDocApp }),
      assign({ cssContent: pipe(get("dom.window"), extractCSS) }),
      assign({
        site: () => config.site,
        cssFilename: inferCssFileName,
        head: createHead(config.site),
        tags: createTags({ config, appChunks, cssChunks }),
      }),
      assign({ html: toHtml }),
      tap(writeHtml),
      tap(writeExtractedCss)
    );
