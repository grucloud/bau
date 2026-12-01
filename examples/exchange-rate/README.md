# Exchange Rate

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

## How it works

The rates for the first currency are fetched from [ExchangeRate-API](https://www.exchangerate-api.com) (`https://api.exchangerate-api.com/v4/latest/<currency>`, free, no key). Changing the first currency or clicking **Swap** fetches new rates, changing the second currency or the amount reuses the loaded ones.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx).

```sh
npx playwright install chrome   # once
npm run test:e2e
```
