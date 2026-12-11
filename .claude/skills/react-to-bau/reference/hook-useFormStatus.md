# useFormStatus

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

The submit button of a form is often a component of its own, from a design system: it needs to know
that its form is being sent, without the form passing it a prop. `useFormStatus` gives it the status
of the form it is in.

Used to:

- disable the submit button while the form is sent;
- show a spinner, or "Saving…", in the button;
- disable the fields of the form while it is sent;
- show the data being sent.

## React and Bau.js

React 19's `useFormStatus`, from `react-dom`, gives a component the status of the form it is in,
without props: usually to disable the submit button while the form is sent. In Bau.js, the form
sets a `pending` state and gives it to the button.

```jsx
// React
import { useFormStatus } from "react-dom";
import saveData from "./saveData";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}

export default function SaveForm() {
  const save = async (formData) => await saveData(formData.get("title"));
  return (
    <form action={save}>
      <input name="title" />
      <SubmitButton />
    </form>
  );
}
```

```js
// Bau.js, ui/submitButton.js
export default function submitButton(context) {
  const { bau } = context;
  const { button } = bau.tags;

  function SubmitButton({ pending }) {
    return button({ disabled: pending }, () =>
      pending.val ? "Saving…" : "Save",
    );
  }

  return { SubmitButton };
}
```

```js
// Bau.js, ui/formStatus.js
// The status of a form: pending while its action runs
export default function formStatus(context) {
  const { bau } = context;
  const pending = bau.state(false);

  // The onsubmit of a form, running action with the fields of the form
  const formAction = (action) => async (event) => {
    event.preventDefault();
    pending.val = true;
    try {
      // The fields are read now: currentTarget is null after an await
      await action(event.currentTarget.elements);
    } finally {
      pending.val = false;
    }
  };

  return { pending, formAction };
}
```

```js
// Bau.js, ui/saveForm.js
import saveData from "./saveData";
import formStatus from "./formStatus";
import submitButton from "./submitButton";

export default function saveForm(context) {
  const { bau } = context;
  const { form, input } = bau.tags;
  const { SubmitButton } = submitButton(context);
  const { pending, formAction } = formStatus(context);

  const save = ({ title }) => saveData(title.value);

  function SaveForm() {
    return form(
      { onsubmit: formAction(save) },
      input({ name: "title" }),
      SubmitButton({ pending }),
    );
  }

  return { SaveForm };
}
```

- `formStatus` gives a form its status: `formAction(save)` is its `onsubmit`, as
  `<form action={save}>`, and sets `pending` while `save` runs. Any form can use it.
- The status is given to the button as a prop, `SubmitButton({ pending })`: the button reads it, it
  is not called again.
- `useFormStatus` also gives `data`, the fields being sent: the action receives them,
  `form.elements`, read by name.
