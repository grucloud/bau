import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import popover from "../popover/popover.js";
import button from "../button/button.js";
import list from "../list/list.js";

import { Colors } from "../constants.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
`
  ).join("\n");

// The ids of the menus and their items
let dropdownMenuCount = 0;

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, li } = bau.tags;
  const Button = button(context);
  const Popover = popover(context);
  const List = list(context);

  const className = css`
    ${colorsToCss()}
  `;

  return function DropdownMenu(...args) {
    let [
      {
        size = componentOptions.size ?? "md",
        variant = componentOptions.variant ?? "outline",
        color = componentOptions.color ?? "neutral",
        label,
        ListItem,
        items,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const itemIndexActive = bau.state(0);
    const openState = bau.state(false);

    const id = `dropdownMenu-${++dropdownMenuCount}`;
    const itemId = (index) => `${id}-item-${index}`;

    // The focus goes to the menu, on its first item, told with
    // aria-activedescendant; closing the dialog gives it back to the button
    const dialogOpen = () => {
      itemIndexActive.val = 0;
      popoverEl.openDialog();
      menuEl.focus();
      openState.val = true;
    };
    const dialogClose = () => {
      popoverEl.closeDialog();
      openState.val = false;
    };
    // Closed by Escape or a click outside too
    const onClose = () => {
      openState.val = false;
    };
    const onclickButton = (event) => {
      popoverEl.open ? dialogClose() : dialogOpen();
      event.preventDefault();
    };

    const onclickItem = (index) => (event) => {
      itemIndexActive.val = index;
      dialogClose();
      event.preventDefault();
    };

    // The keyboard runs an item as a click does: on the element of the item
    const runItem = (index) => {
      const itemEl = menuEl.children[index];
      (itemEl?.firstElementChild ?? itemEl)?.click();
    };

    const last = () => items.length - 1;
    const onkeydown = (event) => {
      if (!popoverEl.open) {
        // The arrow keys open it too; Enter and Space click the button
        if (["ArrowDown", "ArrowUp"].includes(event.key)) {
          event.preventDefault();
          dialogOpen();
        }
        return;
      }
      const moves = {
        ArrowDown: () =>
          itemIndexActive.val < last() ? itemIndexActive.val + 1 : 0,
        ArrowUp: () =>
          itemIndexActive.val <= 0 ? last() : itemIndexActive.val - 1,
        Home: () => 0,
        End: last,
      };
      if (moves[event.key]) {
        itemIndexActive.val = moves[event.key]();
      } else if (event.key == "Enter" || event.key == " ") {
        runItem(itemIndexActive.val);
      } else if (event.key == "Escape") {
        dialogClose();
      } else {
        // Tab and the other keys keep their default
        return;
      }
      event.preventDefault();
    };

    const menuEl = List(
      {
        id: `${id}-menu`,
        role: "menu",
        tabindex: "-1",
        "aria-label": label,
        "aria-activedescendant": () => itemId(itemIndexActive.val),
        class: [color, variant],
      },
      items.map((item, index) =>
        li(
          {
            id: itemId(index),
            role: "menuitem",
            class: () => [itemIndexActive.val == index && "active"],
            onclick: onclickItem(index),
          },
          ListItem(item)
        )
      )
    );

    const buttonEl = Button(
      {
        type: "button",
        "aria-haspopup": "menu",
        "aria-controls": `${id}-menu`,
        "aria-expanded": () => String(openState.val),
        onclick: onclickButton,
        color,
        variant,
        size,
      },
      label
    );

    const popoverEl = Popover({
      "aria-label": label,
      triggerEl: buttonEl,
      contentEl: menuEl,
      onClose,
    });

    return div(
      {
        ...props,
        class: [
          "dropdownMenu",
          color,
          size,
          className,
          componentOptions?.class,
          props?.class,
        ],
        onkeydown,
      },
      buttonEl,
      popoverEl
    );
  };
}
