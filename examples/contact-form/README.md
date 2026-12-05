# Frontend Mentor Content Form

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor Content Form code challenge](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj)

See the [live version](https://grucloud.github.io/bau/frontendmentor/contact-form/)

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

## Validation with HTML and CSS

The form uses the browser's own validation, with almost no JavaScript:

- the fields declare their constraints in HTML: `required`, `type="email"`
- the error messages are written in the HTML, hidden by default, and shown by CSS with the [`:user-invalid`](https://developer.mozilla.org/en-US/docs/Web/CSS/:user-invalid) pseudo-class, which applies once the user has edited the field or tried to submit the form
- an empty email shows "This field is required", an incomplete one "Please enter a valid email address": an empty `placeholder=" "` lets CSS tell them apart with `:placeholder-shown`
- the browser does not submit an invalid form, and moves the focus to the first invalid field

On submit, the browser also shows a tooltip on the first invalid field. `oninvalid` gives it the same message as the page with `setCustomValidity()`, cleared by `oninput` as soon as the user changes the value, otherwise the field would stay invalid.

The rest of the JavaScript is `onsubmit`, called for a valid form: it shows the confirmation and resets the form.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app and fail on any JavaScript error (uncaught exceptions, `console.error`, failed requests, HTTP 4xx/5xx). They check the error messages, the data sent and the confirmation message.

```sh
npx playwright install chrome   # once
npm run test:e2e
```
