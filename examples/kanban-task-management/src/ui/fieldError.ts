// The validation of the form fields, with the constraint validation of the
// browser: validate() sets the error of each field with setCustomValidity(),
// the invalid event gives it to the field, which shows it in a state. The
// error is cleared when the user types.

import type { AppContext } from "../context";

type Control = HTMLInputElement | HTMLTextAreaElement;

// check returns the error message of a value, or "". The first field in
// error gets the focus.
export const validate = (form: HTMLFormElement, checks: [Control, (value: string) => string][]) => {
  for (const [field, check] of checks) field.setCustomValidity(check(field.value));
  // Fires the invalid event on each field in error
  const valid = form.checkValidity();
  checks.find(([field]) => !field.validity.valid)?.[0].focus();
  return valid;
};

export default function fieldError(context: AppContext) {
  const { bau } = context;
  const { div, span } = bau.tags;

  // An input or a textarea, made by control with the given props, and its
  // error shown inside it
  function InputWithError({ id, control }: { id: string; control: (props: object) => Control }) {
    const error = bau.state("");
    return div(
      { class: "input-wrap" },
      control({
        id,
        "aria-invalid": () => String(!!error.val),
        "aria-describedby": `${id}-error`,
        oninvalid: (event: Event) => {
          // Not the message bubble of the browser
          event.preventDefault();
          error.val = (event.target as Control).validationMessage;
        },
        oninput: (event: Event) => {
          (event.target as Control).setCustomValidity("");
          error.val = "";
        },
      }),
      span({ class: "input-error", id: `${id}-error` }, error),
    );
  }

  return { InputWithError };
}
