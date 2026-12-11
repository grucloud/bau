import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { input } = bau.tags;

  const className = css`
    padding: 0.3rem;
    border-radius: var(--global-radius);
    border: none;
    /* WCAG 2.5.8, the size of a target */
    min-height: 24px;
    &.calendar${ofColor} {
      accent-color: var(--accent);
    }
    &:hover {
      filter: brightness(var(--brightness-hover));
    }
  `;

  function Calendar(...args) {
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
        type: "date",
        class: [
          "calendar",
          className,
          color,
          variant,
          size,
          options?.class,
          props?.class,
        ],
      },
      children
    );
  }

  return { Calendar };
}
