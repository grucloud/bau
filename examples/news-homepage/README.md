# Frontend Mentor News Homepage

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor News Homepage code challenge](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl)

See the [live version](https://grucloud.github.io/bau/frontendmentor/news-homepage/)

## Features

- Main article with a hero image, picked for the screen width (desktop or mobile)
- "New" sidebar and three numbered top articles
- Responsive layout: two columns on desktop, stacked on mobile (below 768px)
- Mobile menu: a drawer opened with the menu button, closed with the close button, the overlay, the `Escape` key or by choosing a link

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
