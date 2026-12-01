# Bau in a Single HTML File

This example shows how to use _Bau_ in a single HTML file: no `npm install`, no bundler such as _Vite_, no build step. Open [index.html](./index.html) in a browser and it runs.

## Why

A bundler is the right tool for an application, but it is a lot of setup when all you want is to:

- **try Bau** in a minute, to see how it feels
- **prototype** an idea, or share a reproducible bug report as one file
- **add a bit of interactivity to an existing page**, a static site or a CMS template, without changing how it is built
- **teach** or demo, with nothing to install
- paste it into an online playground such as CodePen or JSFiddle

Bau and Bau CSS are small ES modules with no dependencies, so a browser can load them directly.

## How

### 1. Load Bau from a CDN

The page imports Bau and Bau CSS from [jsDelivr](https://www.jsdelivr.com), in a `<script type="module">`:

```html
<script type="module">
  import Bau from "https://cdn.jsdelivr.net/npm/@grucloud/bau@0.93.0/+esm";
  import BauCss from "https://cdn.jsdelivr.net/npm/@grucloud/bau-css@0.93.0/+esm";
</script>
```

- `type="module"` lets the browser use `import` natively, no bundler needed.
- `/+esm` asks jsDelivr for the package as a browser ready ES module.
- `@0.93.0` pins the version: the page keeps working the same way when new versions are released. Change it to upgrade; [npm](https://www.npmjs.com/package/@grucloud/bau) lists the versions.

### 2. Create the elements

The rest is the usual Bau code: `bau.tags` creates the elements, `css` from Bau CSS creates a class from a CSS template, nested rules included:

```js
const bau = Bau();
const { css } = BauCss();
const { div, header, main, footer } = bau.tags;

const el = div(
  {
    class: css`
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      main {
        flex-grow: 1;
      }
    `,
  },
  header("Header"),
  main("Main"),
  footer("Footer")
);
```

### 3. Mount them in the page

```js
document.getElementsByTagName("body")[0].replaceChildren(el);
```

The script is a module, so it runs once the page is parsed: the `<body>` already exists.

### Run it

Double-click `index.html`, or drag it into the browser: it works from the disk (`file://`), with no web server.

### Going further

Shorter imports with an [import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap), declared once before the modules:

```html
<script type="importmap">
  {
    "imports": {
      "@grucloud/bau": "https://cdn.jsdelivr.net/npm/@grucloud/bau@0.93.0/+esm",
      "@grucloud/bau-css": "https://cdn.jsdelivr.net/npm/@grucloud/bau-css@0.93.0/+esm"
    }
  }
</script>
<script type="module">
  import Bau from "@grucloud/bau";
  import BauCss from "@grucloud/bau-css";
</script>
```

The imports are then the same as in a bundled project, which makes moving the code to one later easier.

## Limits

- **It needs the CDN.** The page does not work offline, and relies on jsDelivr being up. To avoid that, download `bau.js` and `bau-css.js` next to the page and import them with a relative path (`./bau.js`). The page then has to be served by a web server, for instance `npx serve .`: browsers refuse to load modules from local files (`file://`).
- **No build step means no optimizations**: no minification of your own code, no TypeScript, no splitting into several files with hot reload. When the page grows into an application, move to a bundler, see the other examples.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They open `index.html` directly from the disk, without any server, and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They run twice:

- with Bau from the CDN, as the page is written, which needs an internet connection
- with the CDN requests answered by the local `bau/bau.js` and `bau-css/bau-css.js`, to check the current sources work without a bundler

```sh
pnpm install
npx playwright install chrome   # once
npm run test:e2e
```
