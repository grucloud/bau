// A text field with its label: an input, or a textarea when multiline. The
// form reads its value by its name.

import type { AppContext } from "../context";
import fieldError from "./fieldError";

let lastId = 0;

export default function textField(context: AppContext) {
  const { bau } = context;
  const { div, label, input, textarea } = bau.tags;
  const { InputWithError } = fieldError(context);

  // The other props, like name, value, placeholder or autofocus, go to the
  // input or the textarea
  function TextField({
    label: text,
    multiline = false,
    ...props
  }: {
    label: string;
    multiline?: boolean;
    [prop: string]: any;
  }) {
    const id = `text-field-${++lastId}`;
    return div(
      { class: "field" },
      label({ for: id }, text),
      InputWithError({
        id,
        control: (errorProps) =>
          multiline
            ? textarea({ ...errorProps, class: "input", ...props })
            : input({ ...errorProps, class: "input", type: "text", ...props }),
      }),
    );
  }

  return { TextField };
}
