# Testing

React Testing Library and Jest become Vitest in browser mode. Part of the [React to Bau.js
skill](../SKILL.md).

## The problem

The component tests of a React app render with React Testing Library, in jsdom, wrap updates in
`act()`, query by role and text, and mock `fetch`. They must keep testing the same behavior once the
component is a Bau.js one.

## React and Bau.js

- **A real browser**: Vitest in browser mode, driven by Playwright. Focus, keyboard, `<dialog>`,
  `popover` and layout work as for the user; jsdom lacks several of them.
- **No `render()` wrapper**: a component returns its element; append it to `document.body`, remove
  it when the test ends. bau drops the bindings of elements out of the document, so mount before
  expecting updates.
- **No `act()`**: bau updates the DOM in a microtask after a change, `bauMounted` at the next frame.
  `expect.element` retries until the assertion passes, as `findBy` and `waitFor` do. The first
  render is synchronous: the element is complete when the component returns.
- **The same queries**: `page.getByRole`, `getByText`, `getByLabelText` from `vitest/browser`, and
  `userEvent` for clicks and typing.
- **End to end tests** with Playwright or Cypress keep working unchanged if they query by role,
  label and text.

## The setup

```sh
npm install -D vitest @vitest/browser-playwright playwright
npx playwright install chromium
```

```js
// vite.config.js
import { defineConfig } from "vite";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    include: ["test/**/*.test.js"],
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [{ browser: "chromium" }],
    },
  },
});
```

```js
// test/helpers.js
import { onTestFinished } from "vitest";

// Puts an element in the document for the current test, removed when it ends
export const render = (element) => {
  document.body.append(element);
  onTestFinished(() => element.remove());
  return element;
};
```

## A component test

```jsx
// React, Counter.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

test("increments", async () => {
  render(<Counter />);
  expect(screen.getByText("Count: 0")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Increment" }));
  expect(await screen.findByText("Count: 1")).toBeInTheDocument();
});
```

```js
// Bau.js, test/counter.test.js
import { it, expect } from "vitest";
import { page, userEvent } from "vitest/browser";
import { createContext } from "@grucloud/bau-ui/context";
import counter from "../src/ui/counter.js";
import { render } from "./helpers.js";

const context = createContext();
const { Counter } = counter(context);

it("increments", async () => {
  render(Counter());
  await expect.element(page.getByText("Count: 0")).toBeVisible();
  await userEvent.click(page.getByRole("button", { name: "Increment" }));
  await expect.element(page.getByText("Count: 1")).toBeInTheDocument();
});

it("starts from its initial value", () => {
  // The first render is synchronous: no await
  const element = render(Counter({ initial: 5 }));
  expect(element.querySelector("p").textContent).toBe("Count: 5");
});
```

The factory runs once per file, as in the app; the component function once per test.

## Mocking fetch, timers, stores

```js
// Bau.js, test/user.test.js
import { it, expect, vi, afterEach } from "vitest";
import { page } from "vitest/browser";
import { createContext } from "@grucloud/bau-ui/context";
import user from "../src/ui/user.js";
import { render } from "./helpers.js";

const context = createContext();
afterEach(() => vi.restoreAllMocks());

it("shows the user", async () => {
  vi.spyOn(window, "fetch").mockResolvedValue(
    new Response(JSON.stringify({ name: "Ada" })),
  );
  const { User } = user(context);
  render(User({ id: 1 }));
  await expect
    .element(page.getByRole("heading", { name: "Ada" }))
    .toBeVisible();
  expect(window.fetch).toHaveBeenCalledWith("/api/users/1");
});
```

- `jest.fn`, `jest.spyOn`, `jest.mock` become `vi.fn`, `vi.spyOn`, `vi.mock`.
- A store is a plain object of states: give the factory a context with the store the test needs,
  `{ ...context, stores: { selection: { userId: context.bau.state(1) } } }`, and change its states
  in the test.
- Providers and wrappers of React Testing Library are not needed: the context is the argument of the
  factory.
- Fake timers, `vi.useFakeTimers()`, also fake `requestAnimationFrame`: advance them, or keep the
  real ones for tests that wait for a frame.

## Accessibility

bau-ui checks each component with axe-core, the engine of Lighthouse; `jest-axe` becomes:

```js
import axe from "axe-core";

it("is accessible", async () => {
  const element = render(Counter());
  const { violations } = await axe.run(element);
  expect(violations).toEqual([]);
});
```

## Checklist

1. Each React Testing Library test has its Bau.js test, with the same queries by role, label and
   text.
2. No `act()`, no fixed `setTimeout` waits: `expect.element` for what changes.
3. Elements are mounted in `document.body` and removed after each test.
4. Mocks restored after each test.
