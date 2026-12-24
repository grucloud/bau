import assert from "node:assert";
import Path from "node:path";
import createContext from "@grucloud/bausaurus-core/context.js";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  forEach,
  get,
  identity,
  pipe,
  switchCase,
  tap,
  values,
  when,
} from "riocuru";

import createJSDOM from "./jsdom.js";
import { isMarkdownPageChunk } from "./utils.js";
import { hashRE } from "./constants.js";
import { readText } from "./files.js";
import { processMarkdownContent } from "./markdown.js";
import { pagesHashMapToString } from "./pagesHashMap.js";
import { navBarTreeToBreadcrumbs } from "./breadcrumbs.js";
import { navBarTreeToPaginationNav } from "./paginationNav.js";
import { writeNavBarTree } from "./navBarTree.js";

const escape = callProp("replace", /\\|`|\$/g, "\\$&");

const contentToEsModule = ({
  contentHtml,
  toc,
  frontmatter,
  breadcrumbs,
  paginationNav,
}) =>
  `
export const frontmatter = ${JSON.stringify(frontmatter)}
export const toc = ${JSON.stringify(toc)}
export const breadcrumbs =  ${JSON.stringify(breadcrumbs)}
export const paginationNav =  ${JSON.stringify(paginationNav)}
export const contentHtml = \`${escape(contentHtml)}\`
`;

const dom = createJSDOM();

const savePageHash = (pageToHashMap) =>
  pipe(
    all({ chunk: identity, match: ({ fileName }) => fileName.match(hashRE) }),
    tap(({ chunk, match }) => {
      assert(match, `no hash in ${chunk.fileName}`);
      pageToHashMap.set(chunk.name, match[1]);
    })
  );

const generateBundle =
  ({ pageToHashMap }) =>
  (...[, bundle]) => {
    assert(pageToHashMap);
    pipe(
      bundle,
      values,
      filter(isMarkdownPageChunk),
      forEach(savePageHash(pageToHashMap))
    );
  };

const loadMarkdown =
  ({ viteConfig, site, navBarTree }) =>
  (id) =>
    pipe(
      id,
      // Only in dev
      when(callProp("startsWith", site.base), (url) =>
        Path.resolve(site.rootDir, site.srcDir, url.replace(site.base, ""))
      ),
      readText,
      (code) => ({ code, filename: id }),
      processMarkdownContent({
        dom,
        context: createContext({
          window: dom.window,
          config: { base: viteConfig.base },
        }),
      }),
      assign({ site: () => site, navBarTree: () => navBarTree }),
      assign({
        breadcrumbs: navBarTreeToBreadcrumbs,
        paginationNav: navBarTreeToPaginationNav,
      }),
      contentToEsModule
    );

const load = (config) =>
  pipe(
    tap((id) => {
      assert(config.viteConfig);
      assert(id);
      assert(config.site);
      assert(config.navBarTree);
      assert(config.pageToHashMap);
    }),
    switchCase(
      eq("/src/navBarTree.js"),
      () => writeNavBarTree(config),
      eq("/docs/hashmap.json"),
      () => pagesHashMapToString(config.pageToHashMap),
      callProp("endsWith", ".md"),
      loadMarkdown(config),
      undefined
    )
  );

// Without the hash and the query
const cleanUrl = (url) => url?.replace(/[#?].*$/s, "");

const toDevHtml = ({ title }) => `<!DOCTYPE html>
<html>
  <head>
    <title>${title}</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/appDoc/docAppEntry.js"></script>
    <script>
    __BAUSAURUS_SITE_DATA__ = { prod: false };
  </script>
  </body>
</html>`;

const isDocPage = ({ base }) =>
  and(
    ({ req }) => req.originalUrl?.startsWith(base),
    pipe(get("req.url", ""), cleanUrl, callProp("endsWith", ".html"))
  );

const sendDocPage =
  ({ site, server }) =>
  ({ req, res }) =>
    pipe(
      site,
      toDevHtml,
      (html) =>
        server.transformIndexHtml(cleanUrl(req.url), html, req.originalUrl),
      (html) => {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(html);
      }
    );

const createMiddleware = ({ site, server }) =>
  pipe(
    (...[req, res, next]) => ({ req, res, next }),
    switchCase(isDocPage(site), sendDocPage({ site, server }), ({ next }) =>
      next()
    )
  );

const configureServer =
  ({ site }) =>
  (server) =>
  // serve our /docs/index.html
  () => {
    assert(site.base);
    server.middlewares.use(createMiddleware({ site, server }));
  };

const pluginBausaurus = (config) => [
  {
    name: "vite-plugin-bausaurus",
    load: load(config),
    generateBundle: generateBundle(config),
    configureServer: configureServer(config),
  },
];

export default pluginBausaurus;
