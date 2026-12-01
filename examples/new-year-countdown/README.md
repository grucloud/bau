# New Year Countdown

The new year countdown inspired from https://github.com/bradtraversy/vanillawebprojects/tree/master/new-year-countdown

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). The clock is controlled with `page.clock`, so the countdown is checked to the second, including the switch to the following year at midnight.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
