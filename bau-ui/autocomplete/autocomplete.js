import popover from "../popover/popover.js";
import button from "../button/button.js";
import input from "../input/input.js";
import list from "../list/list.js";
import spinner from "../spinner/spinner.js";

import { ofColor } from "../constants.js";

// The ids of the listboxes and their options
let autocompleteCount = 0;

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, li } = bau.tags;
  const { Button } = button(context);
  const { List } = list(context);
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

    /* For the form only */
    & .shadow {
      width: 1px;
      opacity: 0;
      left: 0;
      bottom: 0;
      position: absolute;
    }
    & .popover {
      overflow: hidden;
    }
    & button:is(.plain, .outline)${ofColor}::after {
      color: var(--accent-text);
    }
  `;

  function AutoComplete({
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
    oninvalid,
    ...props
  }) {
    const { Input } = input(context, { variant, color, size });
    const { Spinner } = spinner(context, { variant, color, size });

    const selectedState = bau.state(defaultOption);
    const isSelected = (option) =>
      selectedState.val &&
      getOptionLabel(option) == getOptionLabel(selectedState.val);
    const inputState = bau.state("");
    const openState = bau.state(false);
    // The options that match the text, and the one the arrow keys are on
    const filteredState = bau.state(options);
    const activeState = bau.state(0);

    // The popover of the options
    const { Popover, ...popoverControl } = popover(context);
    const listboxId = `${id ?? `autocomplete-${++autocompleteCount}`}-listbox`;
    const optionId = (index) => `${listboxId}-option-${index}`;

    // The text cleared, all the options shown, the selected one active and
    // in view
    const open = () => {
      popoverControl.open();
      openState.val = true;
      inputState.val = "";
      filteredState.val = options;
      activeState.val = options.findIndex(isSelected);
      const selectedEl = contentEl.querySelector("li.selected");
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: "center" });
        inputEl.scrollIntoView({ block: "end" });
      }
    };

    const close = () => {
      popoverControl.close();
      openState.val = false;
      activeState.val = 0;
    };

    // In the hidden input of the form too
    const choose = (option) => {
      selectedState.val = option;
      shadowEl.value = getOptionValue(option);
      onSelect(option);
    };

    const oninput = ({ target: { value } }) => {
      inputState.val = value;
      activeState.val = 0;
      // The text as typed, not a regular expression: "(" is a character
      const text = value.toLowerCase();
      filteredState.val = options.filter((option) =>
        getOptionLabel(option).toLowerCase().includes(text)
      );
    };

    const onkeydown = (event) => {
      const active = activeState.val;
      const last = filteredState.val.length - 1;
      const moves = {
        ArrowDown: active < last ? active + 1 : 0,
        ArrowUp: active <= 0 ? last : active - 1,
      };
      if (event.key in moves) {
        activeState.val = moves[event.key];
        contentEl
          .querySelectorAll("li")
          [activeState.val]?.scrollIntoView({ block: "center" });
      } else if (event.key == "Enter" || event.key == "Escape") {
        // The input is in the dialog: it is open. Enter: no option when none
        // matches the text
        const option = filteredState.val[active];
        event.key == "Enter" && option && choose(option);
        close();
        event.preventDefault();
      }
    };

    // Opens the dialog of the combobox, the input with its listbox
    const buttonEl = Button(
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": () => String(openState.val),
        onclick: () => (popoverEl.open ? close() : open()),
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
        filteredState.val.length && activeState.val >= 0
          ? optionId(activeState.val)
          : "",
      oninput,
      onkeydown,
    });

    // For the form only: the combobox is the input of the dialog. Its
    // props: name, required, oninvalid; the rest for the component
    const shadowEl = Input({
      class: "shadow",
      tabindex: -1,
      defaultValue: defaultOption && getOptionValue(defaultOption),
      required,
      oninvalid,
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
          filteredState.val.map((option, index) =>
            li(
              {
                id: optionId(index),
                role: "option",
                "aria-selected": () => String(!!isSelected(option)),
                class: () => [
                  activeState.val == index && "active",
                  isSelected(option) && "selected",
                ],
                onclick: () => {
                  choose(option);
                  close();
                },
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
      onClose: () => (openState.val = false),
    });

    // Told the option chosen by default
    defaultOption && onSelect(defaultOption);

    return div(
      {
        ...props,
        class: ["autocomplete", className, componentOptions.class, props.class],
      },
      buttonEl,
      shadowEl,
      popoverEl
    );
  }

  return { AutoComplete };
}
