import popupList from "../utils/popupList.js";
import spinner from "../spinner/spinner.js";

import { ofColor } from "../constants.js";

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, select, option } = bau.tags;
  const { PopupList } = popupList(context);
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
    & button.plain {
      color: var(--font-color-secondary);
    }
    & button.plain${ofColor}::after {
      color: var(--font-color-secondary);
    }
    & button.outline${ofColor}::after {
      color: var(--accent-text);
    }
  `;

  function Select({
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
    // For the hidden select of the form; the rest for the component
    name,
    required,
    value,
    oninvalid,
    ...props
  }) {
    const { Spinner } = spinner(context, { variant, color, size });

    const selectedIndex = bau.state(
      defaultOption
        ? options.findIndex(
            (option) => getOptionValue(option) == getOptionValue(defaultOption)
          )
        : -1
    );

    // In the hidden select of the form too
    const choose = (index) => {
      const option = options[index];
      selectEl.value = getOptionValue(option);
      selectEl.setCustomValidity("");
      selectedIndex.val = index;
      close();
      onSelect(option);
    };

    const { buttonEl, popoverEl, onkeydown, close } = PopupList({
      role: "listbox",
      label,
      items: options,
      Item: Option,
      itemProps: (index) => ({
        role: "option",
        "aria-selected": () => String(selectedIndex.val == index),
      }),
      onClickItem: choose,
      // On the option chosen, else the first one
      activeOnOpen: () => Math.max(selectedIndex.val, 0),
      buttonProps: {
        role: "combobox",
        "aria-label": label,
        class: loading == true && "loading",
        disabled: loading,
      },
      buttonChildren: [
        // The label, until an option is chosen
        () =>
          selectedIndex.val < 0
            ? label
            : getOptionLabel(options[selectedIndex.val]),
        () => loading == true && Spinner({ visibility: loading }),
      ],
      color,
      variant,
      size,
    });

    // Hidden select, required to save the value; hidden from assistive
    // technologies too: the button is the combobox
    const selectEl = select(
      {
        name,
        required,
        oninvalid,
        "aria-label": label,
        tabindex: "-1",
        "aria-hidden": "true",
      },
      option({ value: "" }, "--Select Category--"),
      options.map((opt) =>
        option({ value: getOptionValue(opt) }, getOptionLabel(opt))
      )
    );
    selectEl.value = defaultOption ? getOptionValue(defaultOption) : value;

    return div(
      {
        ...props,
        class: [
          "select",
          color,
          size,
          className,
          componentOptions.class,
          props.class,
        ],
        onkeydown,
      },
      selectEl,
      buttonEl,
      popoverEl
    );
  }

  return { Select };
}
