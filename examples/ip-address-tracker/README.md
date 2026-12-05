# Frontend Mentor Ip Address Tracker

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor Ip Address Tracker code challenge](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0)

See the [live version](https://grucloud.github.io/bau/frontendmentor/ip-address-tracker/)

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

The IP geolocation API, the map tiles and Google Fonts are mocked, so the tests need neither the API keys nor network access to these services.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
