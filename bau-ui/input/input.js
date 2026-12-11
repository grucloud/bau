import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { input } = bau.tags;

  const className = css`
    display: inline-block;
    box-shadow: var(--shadow-s);
    border-radius: var(--global-radius);
    box-sizing: border-box;
    color: inherit;
    transition: background-color var(--transition-fast) ease-in-out;
    /* Readable, WCAG 1.4.3; on solid, the inverse one */
    &::placeholder {
      color: var(--font-color-secondary);
    }
    &.input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &.sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }
    &.md {
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
    }
    &.lg {
      padding: 0.625rem 1rem;
      font-size: 1rem;
    }
    &.input${ofColor} {
      border: 1px solid transparent;
    }
    /* The edge of the field, seen on the background, WCAG 1.4.11; the
       focus ring is the global one */
    &.input.plain${ofColor}:focus {
      border-color: var(--accent-border);
    }
    &.input.outline${ofColor} {
      border-color: var(--accent-border);
    }
    &.input.solid${ofColor} {
      &::placeholder {
        color: var(--font-color-inverse-secondary);
      }
      &:hover {
        background-color: var(--accent-light);
      }
    }
  `;

  function Input(props) {
    const {
      // Use options to set the component size,
      variant = options.variant ?? "outline",
      color = options.color ?? "neutral",
      size = options.size ?? "md",
      ...otherProps
    } = props;

    return input({
      type: "text",
      ...otherProps,
      class: [
        "input",
        options.class,
        size,
        color,
        variant,
        className,
        // An array is flattened, its empty values left out
        props.class,
      ],
    });
  }

  return { Input };
}
