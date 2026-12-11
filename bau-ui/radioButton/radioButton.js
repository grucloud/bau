import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { input } = bau.tags;

  const className = css`
    cursor: pointer;
    &.sm {
      transform: scale(0.8);
    }
    &.md {
    }
    &.lg {
      transform: scale(1.5);
    }
    &.radio-button${ofColor} {
      accent-color: var(--accent);
    }
  `;

  function RadioButton({
    size = options.size ?? "md",
    variant = options.variant ?? "plain",
    color = options.color ?? "neutral",
    ...props
  } = {}) {
    return input({
      ...props,
      type: "radio",
      class: [
        "radio-button",
        size,
        color,
        variant,
        className,
        options?.class,
        props?.class,
      ],
    });
  }

  return { RadioButton };
}
