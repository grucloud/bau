# bau-css with bau

Example on how to use bau-css with bau.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with Google Chrome. They start the vite dev server, load the landing page and every component page, and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx).

```sh
npx playwright install chrome   # once
npm run test:e2e
```
