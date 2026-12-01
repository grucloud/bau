# Bau Derive

Example of a derived state, `bau.derive`, the equivalent of Vue's `computed`.

The heading shows a value derived from two states, `msg` and `count`:

```js
const myComputedVal = bau.derive(() => {
  if (!msg.val) return "";
  if (!count.val) return "";
  return `${msg.val}, ${count.val}`;
});
```

The first click sets `msg`, the following ones increment `count`: the heading stays empty for the first click, then shows "hello world, 1", "hello world, 2"…

The derived function returns early while `msg` is empty, so at first it only reads `msg`: Bau records the dependencies of a derived state each time it runs, and starts following `count` once it is read.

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx).

```sh
npx playwright install chrome   # once
npm run test:e2e
```
