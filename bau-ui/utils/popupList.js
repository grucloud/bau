import popover from "../popover/popover.js";
import button from "../button/button.js";
import list from "../list/list.js";

// The ids of the lists and their items
let count = 0;

// A button that opens a list in a popover: a listbox of options, or a menu.
// The focus goes to the list, which tells the active item with
// aria-activedescendant: the arrow keys, Home and End move it, Enter and
// Space click it, Escape closes. Closing gives the focus back to the button.
export default function popupList(context) {
  const { bau } = context;
  const { li } = bau.tags;
  const { Button } = button(context);
  const { List } = list(context);

  function PopupList({
    role,
    label,
    items,
    Item,
    itemProps,
    onClickItem,
    // The item active when it opens; without, the one before
    activeOnOpen,
    listProps,
    buttonProps,
    buttonChildren,
    color,
    variant,
    size,
  }) {
    // The popover of this list
    const { Popover, ...popoverControl } = popover(context);
    const activeState = bau.state(0);
    const openState = bau.state(false);

    const id = `${role}-${++count}`;
    const itemId = (index) => `${id}-item-${index}`;

    const open = () => {
      if (activeOnOpen) activeState.val = activeOnOpen();
      popoverControl.open();
      listEl.focus();
      openState.val = true;
    };
    // Closed by Escape or a click outside too: onClose
    const close = popoverControl.close;

    const last = () => items.length - 1;
    const onkeydown = (event) => {
      if (!popoverEl.open) {
        // The arrow keys open it too; Enter and Space click the button
        if (event.key == "ArrowDown" || event.key == "ArrowUp") {
          event.preventDefault();
          open();
        }
        return;
      }
      const active = activeState.val;
      const moves = {
        ArrowDown: () => (active < last() ? active + 1 : 0),
        ArrowUp: () => (active <= 0 ? last() : active - 1),
        Home: () => 0,
        End: last,
      };
      if (moves[event.key]) {
        activeState.val = moves[event.key]();
        listEl.children[activeState.val].scrollIntoView({ block: "nearest" });
      } else if (event.key == "Enter" || event.key == " ") {
        // As a click does: on the element of the item, a link for instance
        const itemEl = listEl.children[active];
        (itemEl.firstElementChild ?? itemEl).click();
      } else if (event.key == "Escape") {
        close();
      } else {
        // Tab and the other keys keep their default
        return;
      }
      event.preventDefault();
    };

    const listEl = List(
      {
        id: `${id}-list`,
        role,
        tabindex: "-1",
        "aria-label": label,
        "aria-activedescendant": () => itemId(activeState.val),
        class: [color, variant],
        ...listProps,
      },
      items.map((item, index) =>
        li(
          {
            id: itemId(index),
            class: () => [activeState.val == index && "active"],
            onclick: (event) => {
              activeState.val = index;
              onClickItem(index);
              event.preventDefault();
            },
            ...itemProps(index),
          },
          Item(item)
        )
      )
    );

    const buttonEl = Button(
      {
        type: "button",
        "aria-haspopup": role,
        "aria-controls": `${id}-list`,
        "aria-expanded": () => String(openState.val),
        onclick: (event) => {
          popoverEl.open ? close() : open();
          event.preventDefault();
        },
        color,
        variant,
        size,
        ...buttonProps,
      },
      buttonChildren
    );

    const popoverEl = Popover({
      "aria-label": label,
      triggerEl: buttonEl,
      contentEl: listEl,
      onClose: () => (openState.val = false),
    });

    return { buttonEl, popoverEl, onkeydown, close };
  }

  return { PopupList };
}
