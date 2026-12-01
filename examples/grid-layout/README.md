# Grid Layout

This example implements a minimal web app with a css grid layout:

- Header
- Main content
- Footer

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They check the layout fills the window without scrollbars, with the footer at the bottom, on desktop and mobile.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
