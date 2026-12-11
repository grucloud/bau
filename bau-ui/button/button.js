import { toPropsAndChildren } from "@grucloud/bau/bau.js";

import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;

  const className = css`
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border: none;
    border-radius: var(--global-radius);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    box-sizing: border-box;
    user-select: none;
    transition: all var(--transition-slow);
    /* A subtle edge and the text of the color, or a fill */
    &.outline${ofColor} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${ofColor} {
      color: var(--accent-text);
    }
    &:hover {
      cursor: pointer;
    }
    &:is(.plain, .outline):hover {
      background-color: var(--color-hover);
    }
    &.solid:hover {
      opacity: 0.9;
    }
    &.button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    &.sm {
      padding: 0.25rem 0.75rem;
      font-size: 0.75rem;
      /* WCAG 2.5.8, the size of a target */
      min-width: 1.75rem;
      min-height: 1.75rem;
    }
    &.md {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      min-width: 2.25rem;
      min-height: 2.25rem;
    }
    &.lg {
      padding: 0.5rem 2rem;
      font-size: 1rem;
      min-width: 2.5rem;
      min-height: 2.5rem;
    }
    & i {
      font-style: normal;
    }
  `;

  function Button(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "none",
        color = options.color ?? "none",
        href,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const tagButton = href ? bau.tags.a : bau.tags.button;

    return tagButton(
      {
        ...(!href && { type: "button" }),
        ...props,
        class: [
          "button",

          variant,
          size,
          color,
          className,
          options.class,
          // An array is flattened, its empty values left out
          props.class,
        ],
        href,
      },
      children
    );
  }

  return { Button };
}
