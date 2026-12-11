import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { input } = bau.tags;
  const storageKey = options.storageKey ?? "theme";

  const readStoredTheme = () => {
    try {
      return window.localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  // The theme is kept for the next visit, when the storage is allowed
  const setTheme = (theme) => {
    window.document.documentElement.setAttribute("data-theme", theme);
    for (const el of window.document.getElementsByName("theme-switch")) {
      el.checked = theme == "dark";
    }
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch {}
  };

  setTheme(
    readStoredTheme() ??
      (window.matchMedia?.("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
  );

  const className = css`
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--global-radius);
    appearance: none;
    transition: all var(--transition-fast);
    &::after {
      content: "\u2600";
      font-size: x-large;
      transition: all var(--transition-fast);
    }
    &:checked::after {
      content: "\u263D";
    }
    &:hover {
      cursor: pointer;
      filter: brightness(var(--brightness-hover));
    }
    &:hover.solid {
      filter: brightness(var(--brightness-hover-always));
    }
    &.sm {
      /* WCAG 2.5.8, the size of a target */
      width: max(24px, 1.7rem);
      height: max(24px, 1.7rem);
    }
    &.sm::after {
      font-size: 1rem;
    }
    &.md {
      width: 2rem;
      height: 2rem;
    }
    &.md::after {
      font-size: 1.5rem;
    }
    &.lg {
      width: 3rem;
      height: 3rem;
    }
    &.lg::after {
      font-size: 2.3rem;
    }
    &.theme-switch.outline${ofColor} {
      color: var(--accent-text);
    }
  `;

  function ThemeSwitch(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        onclick,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    return input(
      {
        // Read as "Dark theme, switch, on"
        role: "switch",
        "aria-label": "Dark theme",
        title: "Switch Theme",
        name: "theme-switch",
        ...props,
        class: [
          "theme-switch",
          color,
          variant,
          size,
          className,
          options?.class,
          props.class,
        ],
        type: "checkbox",
        // The theme shown, stored or the one of the system
        checked:
          window.document.documentElement.getAttribute("data-theme") == "dark",
        onclick: (event) => {
          setTheme(event.target.checked ? "dark" : "light");
          onclick?.(event);
        },
      },
      children
    );
  }

  return { ThemeSwitch };
}
