# Bau.js MathML

An example of how to display [MathML](https://www.w3.org/Math/) with Bau

## Workflow

Install the dependencies:

```sh
npm install
```

Start a development server:

```sh
npm run dev
```

Build a production version:

```sh
npm run build
```

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They check that the formulas are built in the MathML namespace and rendered by the browser.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
