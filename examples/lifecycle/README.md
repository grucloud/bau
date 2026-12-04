# Bau.js Lifecycle

Example of the Bau lifecycle methods: the page shows the window scroll position, the scroll listener being added when the element is mounted and removed when it is unmounted.

## Lifecycle methods

Bau calls these methods, passed as properties of an element, during its life:

| Method            | Called                                                                                          | Used here |
| ----------------- | ----------------------------------------------------------------------------------------------- | --------- |
| `bauCreated`      | after the element is created, before it is added to the document                               |           |
| `bauMounted`      | after the element is added to the document, on the next animation frame                         | ✓         |
| `bauUnmounted`    | when the element is removed from the document, detected with a `MutationObserver` on its parent | ✓         |
| `bauChildMutated` | when a child node is added or removed                                                           |           |

Each one receives `{ element }`, plus `record` for `bauChildMutated`.

```js
div(
  {
    bauMounted: () => window.addEventListener("scroll", handleScroll),
    bauUnmounted: () => window.removeEventListener("scroll", handleScroll),
  },
  ScrollNumber(),
  ul(/* 1000 items to scroll */)
);
```

See [Bau Lifecycle](../../.claude/skills/bau/reference/lifecycle.md) for the details and examples of each method.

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They also check that `bauMounted` adds the scroll listener, that the scroll position is displayed, and that `bauUnmounted` removes the listener.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
