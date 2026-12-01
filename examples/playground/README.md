# Bau.js playground

A minimal Bau.js playground built with Vite. It shows that changing a property of a state object, even a deeply nested one, updates the view: `appState.val.label = ...` and `appState.val.address.city = ...`.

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They click both buttons and check the view follows the nested and deeply nested changes.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
