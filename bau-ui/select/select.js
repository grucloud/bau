import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import popover from "../popover/popover.js";
import button from "../button/button.js";
import list from "../list/list.js";
import spinner from "../spinner/spinner.js";

import { Colors } from "../constants.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
& button.plain {
  color: var(--font-color-secondary);
}
& button.plain.${color}::after {
  color: var(--font-color-secondary);
}
& button.outline.${color}::after {
  color: var(--color-${color});
}
`
  ).join("\n");

// The ids of the listboxes and their options
let selectCount = 0;

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, li, select, option } = bau.tags;
  const Button = button(context);
  const Popover = popover(context);
  const List = list(context);

  const className = css`
    & select {
      width: 0;
      height: 0;
      opacity: 0;
      border: 0;
    }
    & dialog {
      outline: none;
    }
    & button {
      &.lg {
        padding: 0.8rem;
      }
      box-shadow: var(--shadow-s);

      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    ${colorsToCss()}
  `;

  return function Select(...args) {
    let [
      {
        size = componentOptions.size ?? "md",
        variant = componentOptions.variant ?? "outline",
        color = componentOptions.color ?? "neutral",
        label,
        Option,
        options,
        defaultOption,
        getOptionLabel,
        getOptionValue,
        onSelect = () => {},
        loading,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const Spinner = spinner(context, { variant, color, size });

    const inputState = bau.state(
      defaultOption ? getOptionLabel(defaultOption) : label
    );
    const openState = bau.state(false);
    const indexOf = (option) =>
      option
        ? options.findIndex(
            (opt) => getOptionValue(opt) == getOptionValue(option)
          )
        : -1;
    // The option chosen, and the one the arrow keys are on
    const selectedIndex = bau.state(indexOf(defaultOption));
    const itemIndexActive = bau.state(Math.max(selectedIndex.val, 0));

    const id = `select-${++selectCount}`;
    const optionId = (index) => `${id}-option-${index}`;

    // The focus goes to the list of options, which tells the active one with
    // aria-activedescendant; closing the dialog gives it back to the button
    const dialogOpen = () => {
      itemIndexActive.val = Math.max(selectedIndex.val, 0);
      popoverEl.openDialog();
      listEl.focus();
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

    const choose = (index) => {
      const option = options[index];
      inputState.val = getOptionLabel(option);
      selectEl.value = getOptionValue(option);
      selectEl.setCustomValidity("");
      selectedIndex.val = index;
      itemIndexActive.val = index;
      dialogClose();
      onSelect(option);
    };

    const onclickItem = (index) => (event) => {
      choose(index);
      event.preventDefault();
    };

    const last = () => options.length - 1;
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
        listEl
          .querySelector(`#${optionId(itemIndexActive.val)}`)
          ?.scrollIntoView({ block: "nearest" });
      } else if (event.key == "Enter" || event.key == " ") {
        choose(itemIndexActive.val);
      } else if (event.key == "Escape") {
        dialogClose();
      } else {
        // Tab and the other keys keep their default
        return;
      }
      event.preventDefault();
    };

    const listEl = List(
      {
        id: `${id}-listbox`,
        role: "listbox",
        tabindex: "-1",
        "aria-label": label,
        "aria-activedescendant": () => optionId(itemIndexActive.val),
        class: [color, variant],
      },
      options.map((option, index) =>
        li(
          {
            id: optionId(index),
            role: "option",
            "aria-selected": () => String(selectedIndex.val == index),
            class: () => [itemIndexActive.val == index && "active"],
            onclick: onclickItem(index),
          },
          Option(option)
        )
      )
    );

    const buttonEl = Button(
      {
        type: "button",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-controls": `${id}-listbox`,
        "aria-expanded": () => String(openState.val),
        "aria-label": label,
        onclick: onclickButton,
        color,
        variant,
        size,
        class: loading == true && "loading",
        disabled: loading,
      },
      // The label, until an option is selected
      inputState,
      () => loading == true && Spinner({ visibility: loading })
    );

    const popoverEl = Popover({
      "aria-label": label,
      triggerEl: buttonEl,
      contentEl: listEl,
      onClose,
    });

    // Hidden select, required to save the value.
    const selectEl = select(
      // Hidden from assistive technologies too: the button is the combobox
      { ...props, "aria-label": label, tabindex: "-1", "aria-hidden": "true" },
      option({ value: "" }, "--Select Category--"),
      options.map((opt) =>
        option({ value: getOptionValue(opt) }, getOptionLabel(opt))
      )
    );

    if (defaultOption) {
      selectEl.value = getOptionValue(defaultOption);
    } else {
      selectEl.value = props.value;
    }

    return div(
      {
        ...props,
        class: [
          "select",
          color,
          size,
          className,
          componentOptions?.class,
          props?.class,
        ],
        onkeydown,
      },
      selectEl,
      buttonEl,
      popoverEl
    );
  };
}
