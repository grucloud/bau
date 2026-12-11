import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { input } = bau.tags;

  const className = css`
    /* WCAG 2.5.8, the size of a target */
    min-height: 24px;
    &.slider${ofColor} {
      accent-color: var(--accent);
    }
  `;

  function Slider(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    return input(
      {
        ...props,
        type: "range",
        class: [
          "slider",
          color,
          variant,
          size,
          className,
          options?.class,
          props.class,
        ],
      },
      children
    );
  }

  return { Slider };
}
