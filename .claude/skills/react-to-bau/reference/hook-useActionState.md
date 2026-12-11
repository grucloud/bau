# useActionState

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A form sent to a server needs the same states each time: pending while it is sent, the error, the
result, wired by hand in every form. `useActionState` ties them to the action of the form, and gives
them back.

Used to:

- a sign-in or sign-up form showing the error of the server;
- a settings form, with its button disabled while it saves;
- a comment form, cleared once the comment is posted;
- a server action returning the validation errors of the fields.

## React and Bau.js

React 19's `useActionState` runs an action when a form is submitted, and gives its result and
whether it is pending. In Bau.js, `onsubmit` reads the fields, sets a `pending` state, awaits the
request, and sets an `error` state.

```jsx
// React
import { useActionState } from "react";
import updateName from "./updateName";

export default function NameForm() {
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      try {
        await updateName(formData.get("name"));
        return null;
      } catch (e) {
        return e.message;
      }
    },
    null,
  );

  return (
    <form action={submitAction}>
      <input name="name" />
      <button disabled={isPending}>Update</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
```

```js
// Bau.js, ui/nameForm.js
import updateName from "./updateName";

export default function nameForm(context) {
  const { bau } = context;
  const { form, input, button, p, div } = bau.tags;
  const pending = bau.state(false);
  const error = bau.state("");

  const onsubmit = async (event) => {
    event.preventDefault();
    // Read before the await: currentTarget is null after it
    const { name } = event.currentTarget.elements;
    pending.val = true;
    error.val = "";
    try {
      await updateName(name.value);
    } catch (e) {
      error.val = e.message;
    } finally {
      pending.val = false;
    }
  };

  function NameForm() {
    return form(
      { onsubmit },
      input({ name: "name" }),
      button({ disabled: pending }, "Update"),
      () => (error.val ? p({ role: "alert" }, error.val) : div()),
    );
  }

  return { NameForm };
}
```

- The `formData` of the action is `form.elements`, read by name: `name.value`.
- The state returned by the action and `isPending` are two states, `error` and `pending`, set by
  the handler. A result to show, not an error, is one more state.
- `useTransition` gives `isPending` outside a form: see
  [hook-useTransition.md](hook-useTransition.md).
