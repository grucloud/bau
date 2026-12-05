# Frontend Mentor Mortgage Repayment Calculator

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor Mortgage Repayment Calculator code challenge](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73)

See the [live version](https://grucloud.github.io/bau/frontendmentor/mortgage-repayment-calculator/)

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
