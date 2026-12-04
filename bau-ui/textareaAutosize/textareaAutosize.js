import { Colors } from "../constants.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
`
  ).join("\n");

// Inspired by https://css-tricks.com/auto-growing-inputs-textareas/#aa-other-ideas

export default function (context, options = {}) {
  const { bau, css } = context;
  const { textarea, div } = bau.tags;

  return function TextareaAutosize({
    size = options.size ?? "md",
    color = options.color ?? "primary",
    variant = options.variant ?? "outline",
    ...otherProps
  } = {}) {
    const className = css`
      ${colorsToCss()}
      display: inline-grid;
      &::after,
      textarea {
        grid-area: 1 / 1;
        font: inherit;
        padding: 0.25em;
      }
      &::after {
        content: attr(data-value) " ";
        visibility: hidden;
        white-space: pre-wrap;
      }
    `;

    // The text sizes the textarea: copied in data-value, drawn hidden after
    // it. The first value, and the one of a state.
    const { value, defaultValue, oninput } = otherProps;
    const valueOf = () =>
      (value && typeof value == "object" ? value.val : value) ??
      defaultValue ??
      "";

    return div(
      { class: ["textarea-autosize", className], "data-value": valueOf },
      textarea({
        ...otherProps,
        oninput: (event) => {
          event.target.parentNode.dataset.value = event.target.value;
          oninput?.(event);
        },
      })
    );
  };
}
