import popupList from "../utils/popupList.js";

export default function (context, componentOptions = {}) {
  const { bau } = context;
  const { div } = bau.tags;
  const { PopupList } = popupList(context);

  function DropdownMenu({
    size = componentOptions.size ?? "md",
    variant = componentOptions.variant ?? "outline",
    color = componentOptions.color ?? "neutral",
    label,
    ListItem,
    items,
    ...props
  }) {
    const { buttonEl, popoverEl, onkeydown, close } = PopupList({
      role: "menu",
      label,
      items,
      Item: ListItem,
      itemProps: () => ({ role: "menuitem" }),
      // The item runs, the menu closes
      onClickItem: () => close(),
      activeOnOpen: () => 0,
      buttonChildren: label,
      color,
      variant,
      size,
    });

    return div(
      {
        ...props,
        class: [
          "dropdownMenu",
          color,
          size,
          componentOptions.class,
          props.class,
        ],
        onkeydown,
      },
      buttonEl,
      popoverEl
    );
  }

  return { DropdownMenu };
}
