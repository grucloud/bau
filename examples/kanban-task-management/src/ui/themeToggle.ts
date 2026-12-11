// The light / dark switch. The theme is saved, and set on <html data-theme>,
// where index.html puts it before the app starts. The factory is called
// once, by the layout: the switches of the sidebar and of the boards menu
// share its state.

import type { AppContext } from "../context";
import Icon from "./icons";

export default function themeToggle(context: AppContext) {
  const { bau, css, window } = context;
  const { div, button } = bau.tags;
  // "light" or "dark"
  const theme = bau.state(window.document.documentElement.dataset.theme);

  const className = css`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    min-height: 3rem;
    border-radius: var(--radius);
    background-color: var(--bg);
    color: var(--muted);
    & [role="switch"] {
      position: relative;
      width: 2.5rem;
      height: 1.25rem;
      padding: 0;
      border: none;
      border-radius: 999px;
      background-color: var(--accent);
      cursor: pointer;
      &:hover {
        background-color: var(--accent-hover);
      }
      &::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background-color: #fff;
        transition: translate 0.2s;
      }
      &[aria-checked="true"]::after {
        translate: 1.25rem 0;
      }
    }
  `;

  const toggle = () => {
    theme.val = theme.val == "dark" ? "light" : "dark";
    window.document.documentElement.dataset.theme = theme.val;
    try {
      window.localStorage.setItem("kanban:theme", theme.val);
    } catch {
      // Not saved: the theme lasts until the page is closed
    }
  };

  function ThemeToggle() {
    return div(
      { class: className },
      Icon("sun", 18),
      button({
        type: "button",
        role: "switch",
        "aria-label": "Dark theme",
        "aria-checked": () => String(theme.val == "dark"),
        onclick: toggle,
      }),
      Icon("moon", 16),
    );
  }

  return { ThemeToggle };
}
