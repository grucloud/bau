# Frontend Mentor Faq Accordion

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor Faq Accordion code challenge](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz)

See the [live version](https://grucloud.github.io/bau/frontendmentor/faq-accordion/)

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

## HTML only accordion

The accordion uses the HTML [`<details>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details) and `<summary>` elements: the browser opens and closes the answers, handles the keyboard and tells screen readers which answer is open, without JavaScript. The same `name` on every `<details>` keeps a single answer open at a time, and the opening is animated in CSS with `::details-content`.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx).

```sh
npx playwright install chrome   # once
npm run test:e2e
```
