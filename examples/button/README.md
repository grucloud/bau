# Bau.js Button

Example of buttons whose properties are either plain values or states:

- **Primitive props**: a fixed background color and click handler.
- **State props**: the color, the label and even the click handler are states. Clicking runs the current handler, which updates the states: the button turns red, its label becomes "Turn Green", and its handler becomes the one turning it back to green.

The `style` property is computed from the color with `renderProp`, re-run whenever one of its `deps` changes:

```js
style: {
  deps: [color],
  renderProp: () => (color) => `background-color: ${color};`,
},
```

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They click both buttons and check the color, the label and the alert.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
