# Fetch data with Bau

This example fetches data and display the result.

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). The GitHub API is mocked: success, slow response, error status and network error.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
