# useId

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Labels and ARIA attributes link elements by id. An id written in a component is repeated when the
component is used twice on a page; a random id differs between the server render and the browser.
`useId` gives a unique id, the same on both.

Used to:

- link a `<label>` to its input: `for` and `id`;
- link a field to its hint or its error: `aria-describedby`;
- link the tabs, the panels, the buttons of an accordion: `aria-controls`, `aria-labelledby`;
- use the same form component several times on a page.

## React and Bau.js

React gives each component instance an id, the same on the server and in the browser, so that
hydration matches them. Bau.js renders on the server too, in Node with a happy-dom or jsdom window,
or with [bau-astro](../../../../bau-astro), but it does not hydrate: the browser renders the page
again, with its own ids. A counter gives them, one per element created.

```jsx
// React
import { useId } from "react";

function Field({ label }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}

export default function SignupForm() {
  return (
    <form>
      <Field label="Name" />
      <Field label="Email" />
    </form>
  );
}
```

```js
// Bau.js, ui/field.js
// In the module: unique in the whole app, even when the factory is called twice
let lastId = 0;

export default function field(context) {
  const { bau } = context;
  const { div, label, input } = bau.tags;

  function Field({ label: text }) {
    // One id per field created
    const id = `field-${++lastId}`;
    return div(label({ for: id }, text), input({ id }));
  }

  return { Field };
}
```

```js
// Bau.js, ui/signupForm.js
import field from "./field";

export default function signupForm(context) {
  const { bau } = context;
  const { form } = bau.tags;
  const { Field } = field(context);

  function SignupForm() {
    return form(Field({ label: "Name" }), Field({ label: "Email" }));
  }

  return { SignupForm };
}
```

- `useId()` is ``const id = `field-${++lastId}` `` in the component function: each call creates an
  element, and gets its own id. It is created once: the component function is not called again.
- The counter is in the module, not in the factory: two calls of `field(context)` share it, and
  their ids do not clash.
- Several ids from one, as with `useId`: `` `${id}-hint` ``, `` `${id}-error` ``, for
  `aria-describedby`.
- A label does not need an id when it holds its input: `label(text, input())`.
