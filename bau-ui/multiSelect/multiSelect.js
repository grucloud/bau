import popupList from "../utils/popupList.js";
import spinner from "../spinner/spinner.js";
import checkbox from "../checkbox/checkbox";
import { ofColor } from "../constants.js";

export default function (context, componentOptions = {}) {
  const { bau, css } = context;
  const { div, select, option } = bau.tags;
  const { PopupList } = popupList(context);
  const { Checkbox } = checkbox(context, {
    color: "neutral",
    variant: "outline",
  });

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
    & button:is(.plain, .outline)${ofColor}::after {
      color: var(--accent-text);
    }
  `;

  function MultiSelect({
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
    // For the hidden select of the form; the rest for the component
    required,
    oninvalid,
    ...props
  }) {
    const { Spinner } = spinner(context, { variant, color, size });

    const selectedState = bau.state(defaultValue);
    const isSelected = (option) =>
      selectedState.val.some(
        (selected) => getOptionValue(selected) == getOptionValue(option)
      );

    // Selected or not, in the state and in the hidden select of the form
    const toggle = (index) => {
      const option = options[index];
      selectedState.val = isSelected(option)
        ? selectedState.val.filter(
            (selected) => getOptionValue(selected) != getOptionValue(option)
          )
        : [...selectedState.val, option];
      selectEl.options[index + 1].selected = isSelected(option);
      onSelect(selectedState.val);
    };

    const { buttonEl, popoverEl, onkeydown } = PopupList({
      role: "listbox",
      label,
      items: options,
      // Shows the choice: the option says it to the screen readers, the
      // click on it toggles it
      Item: (option) =>
        div(
          { class: "option" },
          Checkbox({ checked: () => isSelected(option), inert: true }),
          Option(option)
        ),
      itemProps: (index) => ({
        role: "option",
        "aria-selected": () => String(isSelected(options[index])),
      }),
      onClickItem: toggle,
      listProps: { "aria-multiselectable": "true" },
      buttonProps: {
        role: "combobox",
        "aria-label": label,
        class: loading == true && "loading",
        disabled: loading,
      },
      buttonChildren: [
        () =>
          selectedState.val.length ? renderValue(selectedState.val) : label,
        () => loading == true && Spinner({ visibility: loading }),
      ],
      color,
      variant,
      size,
    });

    // Hidden select, required to save the value; hidden from the keyboard
    // and the screen readers: the button is the combobox
    const selectEl = select(
      {
        name,
        required,
        oninvalid,
        multiple: true,
        tabindex: "-1",
        "aria-hidden": "true",
      },
      option({ value: "" }, "--Category--"),
      options.map((opt) =>
        option(
          { value: getOptionValue(opt), selected: isSelected(opt) },
          getOptionLabel(opt)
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

  return { MultiSelect };
}
