import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const className = css`
    display: inline-flex;
    border-radius: var(--global-radius);
    & button:not(:last-child) {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    & button:not(:first-child) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    &.toggle-group${ofColor} {
      & button:not(:last-child) {
        border-right: 1px solid var(--accent-text) !important;
      }
      & button:not(:first-child) {
        border-left: 1px solid var(--accent-text) !important;
      }
    }

    &.toggle-group.outline${ofColor} {
      border: none;
    }

    &.toggle-group.solid${ofColor} {
      & button:not(:last-child) {
        border-right: 1px solid var(--accent-lightest) !important;
      }
    }
  `;

  function ToggleGroup(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "outline",
        color = options.color ?? "neutral",
        exclusive = false,
        onChange = () => {},
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const selectedSet = new Set();

    const onclick = (event) => {
      const toggle = event.target.closest("button");
      if (!toggle) return;
      const { value } = toggle;
      if (exclusive) {
        selectedSet.clear();
        selectedSet.add(value);
      } else {
        if (selectedSet.has(value)) {
          selectedSet.delete(value);
        } else {
          selectedSet.add(value);
        }
      }
      onChange({ event, values: [...selectedSet] });
    };

    return div(
      {
        role: "group",
        ...props,
        class: [
          "toggle-group",
          size,
          color,
          variant,
          className,
          options?.class,
          props?.class,
        ],
        onclick,
      },
      children
    );
  }

  return { ToggleGroup };
}
