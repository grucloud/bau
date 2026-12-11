// The "more" button and its menu: Edit / Delete of a board or a task.
//
// The menu is a native popover, opened by its button (popovertarget): the
// browser closes it with Escape or a click outside, and gives the focus back
// to the button. Its first item has the focus when it opens (autofocus); the
// arrow keys move between the items.

import type { AppContext } from "../context";
import Icon from "./icons";

// onclick gets the click event: an item of a menu in a dialog can close it
export type MenuItem = { label: string; danger?: boolean; onclick: (event: MouseEvent) => void };

let lastId = 0;

export default function menu(context: AppContext) {
  const { bau, css } = context;
  const { div, button, ul, li } = bau.tags;

  const className = css`
    & > [popover] {
      /* Under the button, aligned on its right side */
      position-area: bottom span-left;
      margin: 0.75rem 0 0;
      min-width: 12rem;
      padding: 0.5rem;
      list-style: none;
      border-radius: var(--radius);
      background-color: var(--surface-raised);
      color: var(--text);
      box-shadow: 0 10px 20px #3641531a;
      border: 1px solid var(--line);
    }
    & [role="menuitem"] {
      display: block;
      width: 100%;
      padding: 0.5rem;
      border: none;
      border-radius: 0.25rem;
      background: none;
      color: var(--muted);
      text-align: left;
      cursor: pointer;
      &:hover,
      &:focus-visible {
        background-color: var(--accent-subtle);
        color: var(--text);
        outline: none;
      }
      &.danger {
        color: var(--danger);
      }
    }
  `;

  // The next or the previous item, from the item that has the focus
  const onkeydown = (event: KeyboardEvent) => {
    const row = (event.target as HTMLElement).closest("li");
    const list = event.currentTarget as HTMLElement;
    const next =
      event.key == "ArrowDown"
        ? (row?.nextElementSibling ?? list.firstElementChild)
        : event.key == "ArrowUp"
          ? (row?.previousElementSibling ?? list.lastElementChild)
          : undefined;
    if (!next) return;
    event.preventDefault();
    (next.firstElementChild as HTMLElement | null)?.focus();
  };

  function Menu({ label, items }: { label: string; items: MenuItem[] }) {
    const id = `menu-${++lastId}`;
    return div(
      { class: className },
      button(
        {
          type: "button",
          class: "icon-button",
          "aria-label": label,
          "aria-haspopup": "menu",
          popovertarget: id,
          // The menu is placed from it
          style: `anchor-name: --${id}`,
        },
        Icon("more", 20),
      ),
      ul(
        { id, popover: "auto", role: "menu", "aria-label": label, style: `position-anchor: --${id}`, onkeydown },
        items.map((item, index) =>
          li(
            { role: "none" },
            button(
              {
                type: "button",
                role: "menuitem",
                class: item.danger ? "danger" : "",
                autofocus: index == 0,
                // Closes the menu
                popovertarget: id,
                popovertargetaction: "hide",
                onclick: item.onclick,
              },
              item.label,
            ),
          ),
        ),
      ),
    );
  }

  return { Menu };
}
