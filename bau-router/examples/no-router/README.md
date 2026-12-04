# Bau Router: No Router

A home page, an about page and a page for the other paths, routed without a library: a state of the path, set by the links and by back and forward. Once routes take parameters, or are nested, use [bau-router](../../README.md).

- [ui/app.js](./ui/app.js): the pages, the links and the routing.
- [main.js](./main.js): creates the context and mounts the app.

The same app in React, side by side: [routing](../../../.claude/skills/react-to-bau/reference/routing.md).

## Workflow

```sh
npm install
npm run dev
```

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, which serves the app for every path, and fail on any JavaScript error. They follow the links, go back and forward, visit paths directly, and check that navigating does not load the page again.

```sh
npm run test:e2e
```
