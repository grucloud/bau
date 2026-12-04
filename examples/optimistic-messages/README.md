# Optimistic Messages

A message is shown at once, marked as being sent, before the server answers: then it is shown as sent, or removed with an error if sending failed. What React does with [useOptimistic](https://react.dev/reference/react/useOptimistic), with Bau.js: the messages being sent are a state of their own.

- [thread.js](./thread.js): the messages, the form and the optimistic update.
- [deliverMessage.js](./deliverMessage.js): a mock of the server. It answers after one second, and refuses the message "fail".

See [Migrating a React app to Bau.js](../../.claude/skills/react-to-bau/reference/async.md#useoptimistic) for the React version side by side.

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

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error. They send messages, and check they are shown as being sent, then as sent, or removed with an error.

```sh
npm run test:e2e
```
