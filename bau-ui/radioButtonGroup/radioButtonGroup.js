import radioButton from "../radioButton";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div, label } = bau.tags;
  const { RadioButton } = radioButton(context);

  const className = css`
    display: flex;
    flex-direction: row;
    gap: 0.5rem;
    & label {
      display: flex;
      flex-direction: row;
      align-items: center;
      border: 1px dotted var(--color-emphasis-500);
      border-radius: var(--global-radius);
      gap: 0.5rem;
      padding: 0.5rem;
      cursor: pointer;
      > div {
        display: flex;
        flex-direction: column;
      }
    }
  `;

  function RadioButtonGroup({
    size = options.size ?? "md",
    variant = options.variant ?? "none",
    color = options.color ?? "neutral",
    name,
    oninput,
    radios = [],
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    ...props
  } = {}) {
    return div(
      {
        role: "radiogroup",
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledby,
        class: [
          "radioButtonGroup",
          size,
          color,
          variant,
          className,
          options?.class,
          props?.class,
        ],
      },
      radios.map(({ value, Label }) =>
        label(
          RadioButton({
            ...props,
            size,
            variant,
            color,
            id: name ? `${name}-${value}` : undefined,
            name,
            checked: value == props.value,
            value,
            oninput,
          }),
          Label()
        )
      )
    );
  }

  return { RadioButtonGroup };
}
