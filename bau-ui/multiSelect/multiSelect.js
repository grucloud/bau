import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import popover from "../popover/popover.js";
import button from "../button/button.js";
import list from "../list/list.js";
import spinner from "../spinner/spinner.js";
import checkbox from "../checkbox/checkbox";
import { Colors } from "../constants.js";

const colorsToCss = () =>
  Colors.map(
    (color) =>
      `
& button.plain.${color}::after {
  color: var(--color-${color});
}
& button.outline.${color}::after {
  color: var(--color-${color});
}
`
  ).join("\n");

// The ids of the listboxes and their options
let multiSelectCount = 0;

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, li, select } = bau.tags;
  const Button = button(context);
  const Popover = popover(context);
  const List = list(context);
  const Checkbox = checkbox(context, { color: "neutral", variant: "outline" });

  const className = css`
    & select {
      width: 0;
      height: 0;
      opacity: 0;
    }
    & button {
      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & .option {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      flex-grow: 1;
    }
    ${colorsToCss()}
  `;

  return function MultiSelect(...args) {
    let [
      {
        size = componentOptions.size ?? "md",
        variant = componentOptions.variant ?? "outline",
        color = componentOptions.color ?? "neutral",
        name,
        label,
        Option,
        options,
        defaultValue = [],
        getOptionLabel,
        getOptionValue,
        renderValue,
        onSelect = () => {},
        loading,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const Spinner = spinner(context, { variant, color, size });

    const valueOf = (option) => getOptionValue(option);
    const selectedState = bau.state(defaultValue);
    const isSelected = (option) =>
      selectedState.val.some((v) => valueOf(v) == valueOf(option));
    const openState = bau.state(false);
    const itemIndexActive = bau.state(0);

    const id = `multiSelect-${++multiSelectCount}`;
    const optionId = (index) => `${id}-option-${index}`;

    // The focus goes to the list of options, which tells the active one with
    // aria-activedescendant; closing the dialog gives it back to the button
    const dialogOpen = () => {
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

    // Selected or not, in the state and in the hidden select of the form
    const toggle = (index) => {
      const option = options[index];
      selectedState.val = isSelected(option)
        ? selectedState.val.filter((v) => valueOf(v) != valueOf(option))
        : [...selectedState.val, option];
      selectEl.options[index + 1].selected = isSelected(option);
      itemIndexActive.val = index;
      onSelect(selectedState.val);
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
        toggle(itemIndexActive.val);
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
        "aria-multiselectable": "true",
        "aria-label": label,
        "aria-activedescendant": () => optionId(itemIndexActive.val),
        class: [color, variant],
      },
      options.map((option, index) =>
        li(
          {
            id: optionId(index),
            role: "option",
            "aria-selected": () => String(isSelected(option)),
            class: () => [itemIndexActive.val == index && "active"],
            onclick: (event) => {
              toggle(index);
              event.preventDefault();
            },
          },
          div(
            { class: "option" },
            // Shows the choice: the option says it to the screen readers,
            // the click on it toggles it
            Checkbox({
              checked: () => isSelected(option),
              inert: true,
            }),
            Option(option)
          )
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
      () => (selectedState.val.length ? renderValue(selectedState.val) : label),
      () => loading == true && Spinner({ visibility: loading })
    );

    const popoverEl = Popover({
      "aria-label": label,
      triggerEl: buttonEl,
      contentEl: listEl,
      onClose,
    });

    // Hidden select, required to save the value; hidden from the keyboard
    // and the screen readers: the button is the combobox
    const selectEl = select(
      {
        name,
        multiple: true,
        ...props,
        tabindex: "-1",
        "aria-hidden": "true",
      },
      bau.tags.option({ value: "" }, "--Category--"),
      options.map((option) =>
        bau.tags.option(
          { value: valueOf(option), selected: isSelected(option) },
          getOptionLabel(option)
        )
      )
    );

    return div(
      {
        ...props,
        class: [
          "multiSelect",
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
