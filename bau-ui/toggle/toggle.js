import { toPropsAndChildren } from "@grucloud/bau/bau.js";

export default function (context, options = {}) {
  const { bau, css, createGlobalStyles } = context;
  const { button } = bau.tags;

  createGlobalStyles`
    :root {
      --toggle-background-color: rgba(0, 0, 0, 0.3);
    }
    html[data-theme="dark"] {
      --toggle-background-color: rgba(255, 255, 255, 0.4)
    }
  `;

  const className = css`
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    min-width: 2rem;
    min-height: 2rem;
    border: none;
    border-radius: var(--global-radius);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    box-sizing: border-box;
    user-select: none;
    transition: all var(--transition-slow);
    box-sizing: border-box;
    cursor: pointer;
    &[selected="true"],
    &[aria-pressed="true"] {
      background-color: var(--toggle-background-color);
      box-shadow: var(--shadow-lg);
    }
    &[selected="true"].solid,
    &[aria-pressed="true"].solid {
      filter: brightness(80%) !important;
    }
    &.outline,
    &.solid {
      box-shadow: var(--shadow-sm);
    }
    &.outline:hover,
    &.solid:hover {
      box-shadow: var(--shadow-lg);
    }
    &:hover:not([aria-pressed="true"]) {
      filter: brightness(var(--brightness-hover)) !important;
    }
    &:hover.solid:not([aria-pressed="true"]) {
      filter: brightness(var(--brightness-hover-always)) !important;
    }
    &.sm {
      padding: 0.3rem;
    }
    &.md {
      padding: 0.2rem 0.8rem;
    }
    &.lg {
      padding: 0.2rem 2rem;
    }
  `;

  function Toggle(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "outline",
        color = options.color ?? "neutral",
        onclick,
        selected,
        // Controlled by selected, a boolean or a state, or pressed at first
        "aria-pressed": pressed = selected ?? "false",
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    return button(
      {
        type: "button",
        ...props,
        selected,
        "aria-pressed": pressed,
        onclick: (event) => {
          // The button, not the icon clicked in it. Pressed or released by
          // itself, unless selected drives it.
          const button = event.currentTarget;
          selected === undefined &&
            button.setAttribute(
              "aria-pressed",
              button.getAttribute("aria-pressed") == "true" ? "false" : "true"
            );
          onclick && onclick(event);
        },

        class: [
          "toggle",
          size,
          color,
          variant,
          className,
          options?.class,
          props?.class,
        ],
      },
      children
    );
  }

  return { Toggle };
}
