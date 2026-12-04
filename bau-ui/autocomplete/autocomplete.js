import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import popover from "../popover/popover.js";
import button from "../button/button.js";
import input from "../input/input.js";
import list from "../list/list.js";
import spinner from "../spinner/spinner.js";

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
let autocompleteCount = 0;

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, li } = bau.tags;
  const className = css`
    position: relative;
    overflow: hidden;
    height: fit-content;
    & button {
      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & .content {
      display: flex;
      flex-direction: column;
      max-height: 100vh;
      overflow: hidden;
      & ul {
        border-width: 0px !important;
        overflow-y: scroll;
      }
      & input {
        padding: 0.8rem;
        margin: 0.3rem;
      }
    }

    ${colorsToCss()}
  `;

  return function AutoComplete(...args) {
    let [
      {
        size = componentOptions.size ?? "md",
        variant = componentOptions.variant ?? "outline",
        color = componentOptions.color ?? "neutral",
        label,
        placeholder,
        Option,
        options,
        defaultOption,
        getOptionLabel,
        getOptionValue,
        onSelect = () => {},
        id,
        required,
        name,
        loading,
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const Popover = popover(context);
    const Button = button(context);
    const Input = input(context, { variant, color, size });
    const List = list(context);
    const Spinner = spinner(context, { variant, color, size });

    const selectedState = bau.state(defaultOption);

    const inputState = bau.state(props.value);
    const openState = bau.state(false);
    const itemIndexActive = bau.state(0);

    const onClose = () => {
      openState.val = false;
    };

    const optionsFilteredState = bau.state(options);

    const isOptionSelected = (selectedState) => (options) =>
      selectedState.val &&
      getOptionLabel(options) == getOptionLabel(selectedState.val);

    const dialogOpen = () => {
      popoverEl.openDialog();
      openState.val = true;
      inputState.val = "";
      optionsFilteredState.val = options;
      itemIndexActive.val = options.findIndex(isOptionSelected(selectedState));
      const activeEl = contentEl.querySelector("li.selected");
      if (activeEl) {
        activeEl.scrollIntoView({ block: "center" });
        inputEl.scrollIntoView({ block: "end" });
      }
    };

    const dialogClose = () => {
      popoverEl.closeDialog();
      openState.val = false;
      itemIndexActive.val = 0;
    };

    const oninput = (event) => {
      const { value } = event.target;
      inputState.val = value;
      itemIndexActive.val = 0;
      if (value) {
        // The text as typed, not a regular expression: "(" is a character
        const text = value.toLowerCase();
        optionsFilteredState.val = options.filter((option) =>
          getOptionLabel(option).toLowerCase().includes(text)
        );
      } else {
        optionsFilteredState.val = options;
      }
    };

    const onclickButton = (event) => {
      popoverEl.open ? dialogClose() : dialogOpen();
    };

    const saveOption = (option) => {
      selectedState.val = option;
      inputShadowEl.value = getOptionValue(option);
    };

    const onclickItem =
      ({ option, index }) =>
      (event) => {
        saveOption(option);
        itemIndexActive.val = index;
        dialogClose();
      };

    const scrollIntoView = () => {
      const activeEl = contentEl.querySelector("li.active");
      if (activeEl) {
        activeEl.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    };

    const onkeydown = (event) => {
      switch (event.key) {
        case "Escape":
          dialogClose();
          event.preventDefault();
          break;
        case "ArrowDown":
          if (itemIndexActive.val < optionsFilteredState.val.length - 1) {
            itemIndexActive.val++;
          } else {
            itemIndexActive.val = 0;
          }
          scrollIntoView();
          break;
        case "ArrowUp":
          if (itemIndexActive.val <= 0) {
            itemIndexActive.val = optionsFilteredState.val.length - 1;
          } else {
            itemIndexActive.val--;
          }
          scrollIntoView();
          break;
        case "Enter": {
          // The input is in the dialog: it is open. No option when none
          // matches the text
          const option = optionsFilteredState.val[itemIndexActive.val];
          option && saveOption(option);
          dialogClose();
          event.preventDefault();
          break;
        }
      }
    };

    const listboxId = `${id ?? `autocomplete-${++autocompleteCount}`}-listbox`;
    const optionId = (index) => `${listboxId}-option-${index}`;

    // Opens the dialog of the combobox, the input with its listbox
    const buttonEl = Button(
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": () => String(openState.val),
        onclick: onclickButton,
        variant,
        color,
        size,
        class: [loading == true && "loading"],
        disabled: loading,
      },
      () => (selectedState.val ? getOptionLabel(selectedState.val) : label),
      () => loading == true && Spinner({ visibility: loading })
    );

    const inputEl = Input({
      value: inputState,
      placeholder,
      autofocus: true,
      type: "search",
      autocomplete: "off",
      autocapitalize: "none",
      spellcheck: false,
      role: "combobox",
      "aria-label": label,
      "aria-autocomplete": "list",
      "aria-controls": listboxId,
      // The listbox is shown with the input
      "aria-expanded": "true",
      "aria-activedescendant": () =>
        optionsFilteredState.val.length && itemIndexActive.val >= 0
          ? optionId(itemIndexActive.val)
          : "",
      oninput,
      onkeydown,
      ...props,
    });

    const inputShadowEl = Input({
      class: css`
        width: 1px;
        opacity: 0;
        left: 0;
        bottom: 0;
        position: absolute;
      `,
      tabindex: -1,
      defaultValue: defaultOption && getOptionValue(defaultOption),
      required,
      // For the form only: the combobox is the input of the dialog
      "aria-hidden": "true",
      name,
    });

    const contentEl = div(
      { class: [variant, color, size, "content"] },
      inputEl,
      () =>
        List(
          {
            id: listboxId,
            role: "listbox",
            "aria-label": label,
            class: [variant, color, size],
          },
          optionsFilteredState.val.map((option, index) =>
            li(
              {
                id: optionId(index),
                role: "option",
                "aria-selected": () =>
                  String(!!isOptionSelected(selectedState)(option)),
                class: () => [
                  itemIndexActive.val == index && "active",
                  isOptionSelected(selectedState)(option) && "selected",
                ],
                onclick: onclickItem({ option, index }),
              },
              Option(option)
            )
          )
        )
    );

    const popoverEl = Popover({
      id,
      "aria-label": label,
      triggerEl: buttonEl,
      contentEl,
      onClose,
      class: css`
        overflow: hidden;
      `,
    });

    return div(
      {
        ...props,
        class: [
          "autocomplete",
          className,
          componentOptions?.class,
          props?.class,
        ],
      },
      bau.bind({
        deps: [selectedState],
        render: () => (selected) => {
          if (selected) {
            inputShadowEl.value = getOptionValue(selected);
            onSelect(selected);
          }
        },
      }),
      buttonEl,
      inputShadowEl,
      popoverEl
    );
  };
}
