# Frontend Mentor Gamer Sign-up Form

Here is the implementation in [Bau.js](https://github.com/grucloud/bau) of the [Frontend Mentor Gamer sign-up form challenge](https://www.frontendmentor.io/challenges): the sign-up form of NEONCORE, a competitive-gaming network.

See the [live version](https://grucloud.github.io/bau/frontendmentor/gamer-sign-up-form/)

The design and the assets are in [challenge](./challenge).

## Workflow

Install the dependencies from the root of the repository:

```sh
pnpm install
```

Start a development server:

```sh
npm run dev
```

Build a production version:

```sh
npm run build
```

## Features

- Validation of the callsign, the email, the password, the confirmation and the terms.
- A strength meter for the password: Weak, Fair, Good or Strong.
- A show/hide button for each password.
- A loading state, `Transmitting_`, while the form submits, then a success message in the same panel.
- The Operator ID readout mirrors the form. On desktop it lists each field with its status (Pending, OK, a fault code or Locked); on mobile and tablet it is a one-line strip.
- Optional extras:
  - The panel shakes on an invalid submit, unless the user prefers reduced motion.
  - Autofill, text selection and the scrollbar follow the dark theme.

## Code

- [src/validate.ts](./src/validate.ts): the validation rules and the password strength, as pure functions.
- [src/signUp.ts](./src/signUp.ts): the page, its states and its styles.
- [src/style.css](./src/style.css): the fonts, the color tokens and the page background.

### When a field is checked

The challenge asks for a behavior the browser's own validation (`:user-invalid`) doesn't have:

- A field is checked when it loses focus with something in it.
- After that, it is checked on every keystroke.
- An empty field only shows its error on submit.
- The readout must know the status of every field.

So the form uses `novalidate`. A bau state holds each value and whether the field has been checked; the error messages, the check icons, the meter and the readout are derived from these states.

The error messages read the values only once their field is checked (`checked.val ? fault() : undefined`). This needs `@grucloud/bau` with conditional dependencies: a reactive function is subscribed to the states it reads on every run, not only the first one (see `bau/test/browser/conditional-deps.test.js`).

### Accessibility

- Each field is connected to its hint, error and strength with `aria-describedby`, and marked with `aria-invalid`.
- The show/hide buttons are toggle buttons (`aria-pressed`).
- On an invalid submit, focus moves to the first invalid field, and a live region announces "N fields need attention".
- During submission, a disabled `fieldset` locks the fields.
- On success, focus moves to the "Handshake complete" heading.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They start the vite dev server, load the app, and fail on any JavaScript error. They cover:

- each validation rule and when it shows;
- the strength meter and the show/hide buttons;
- the readout;
- invalid and valid submits, and a keyboard-only run;
- the mobile layout.

[e2e/validate.spec.ts](./e2e/validate.spec.ts) unit-tests the rules without a browser.

```sh
npm run test:e2e
```

The tests save screenshots in `test-results/`, named after the design files, to compare with [challenge/design](./challenge/design).
