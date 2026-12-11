import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;

  const className = css`
    display: inline-flex;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    & .button:not(:last-child) {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    & .button:not(:first-child) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    &.button-group${ofColor} {
      & .button:not(:last-child) {
        border-right: 1px solid var(--accent-text) !important;
      }
      & .button:not(:first-child) {
        border-left: 1px solid var(--accent-text) !important;
      }
    }

    &.button-group.outline${ofColor} {
      border: none;
    }

    &.button-group.solid${ofColor} {
      & .button:not(:last-child) {
        border-right: 1px solid var(--accent-lightest) !important;
      }
    }
  `;

  function ButtonGroup(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    return div(
      {
        role: "group",
        ...props,
        class: [
          "button-group",
          variant,
          color,
          size,
          className,
          options?.class,
          props?.class,
        ],
      },
      children
    );
  }

  return { ButtonGroup };
}
