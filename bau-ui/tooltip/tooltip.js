import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { focusable } from "../utils/control.js";

let tooltipCount = 0;

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { div } = bau.tags;

  const className = css`
    position: relative;
    display: inline-block;
    & .container {
      & .content {
        box-shadow: var(--shadow-m);
        border-radius: var(--global-radius);
        padding: 0.3rem;
      }
      white-space: nowrap;
      position: absolute;
      z-index: 10;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease-in-out;
    }
    & .visible.container {
      visibility: visible;
      opacity: 1;
    }
    & .top.container {
      bottom: 100%;
      padding-bottom: 0.3rem;
    }
    & .bottom.container {
      top: 100%;
      padding-top: 0.3rem;
    }
    & .right.container {
      left: 100%;
      padding-left: 0.3rem;
    }
    & .left.container {
      right: 100%;
      padding-right: 0.3rem;
    }
    /* Along the side: at its start, centered or at its end */
    & .top.container,
    & .bottom.container {
      &.start {
        left: 0%;
      }
      &.centered {
        left: 50%;
        transform: translateX(-50%);
      }
      &.end {
        left: 100%;
        transform: translateX(-100%);
      }
    }
    & .left.container,
    & .right.container {
      &.start {
        top: 0%;
      }
      &.centered {
        top: 50%;
        transform: translateY(-50%);
      }
      &.end {
        top: 100%;
        transform: translateY(-100%);
      }
    }
  `;

  function Tooltip(...args) {
    let [
      {
        titleEl,
        side = "bottom-start",
        size = options.size ?? "md",
        variant = options.variant ?? "outline",
        color = options.color ?? "neutral",
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    const tooltipId = `tooltip-${++tooltipCount}`;
    const tooltipContentEl = div(
      {
        class: ["container", ...side.split("-")],
      },
      div(
        {
          id: tooltipId,
          class: ["content", color, variant, size],
          role: "tooltip",
        },
        titleEl
      )
    );

    // Shown in the window: past one of its edges, on the other side
    const sideClasses = ["container", ...side.split("-")];
    const show = () => {
      const rect = tooltipContentEl.getBoundingClientRect();
      const moves = [
        rect.x < 0 && ["right", "left"],
        rect.right > window.innerWidth && ["left", "right"],
        rect.y < 0 && ["bottom", "top"],
        rect.bottom > window.innerHeight && ["top", "bottom"],
      ].filter(Boolean);
      tooltipContentEl.className = [
        ...sideClasses.filter(
          (name) => !moves.some(([, from]) => from == name)
        ),
        ...moves.map(([to]) => to),
        "visible",
      ].join(" ");
    };
    const hide = () => {
      tooltipContentEl.className = sideClasses.join(" ");
    };

    const rootEl = div(
      {
        ...props,
        class: ["tooltip", className, options.class, props.class],
        onmouseover: show,
        onmouseout: hide,
        // The keyboard shows it too, at once, not when mounted: it can get
        // the focus before the next frame
        // addEventListener: the DOM has no onfocusin property
        // No removeEventListener: collected with the element
        bauCreated: (input) => {
          input.element.addEventListener("focusin", show);
          input.element.addEventListener("focusout", hide);
          props.bauCreated?.(input);
        },
        // Dismissed without moving the pointer or the focus
        // A block: a handler returning false would cancel every other key
        onkeydown: (event) => {
          event.key == "Escape" && hide();
        },
      },
      children,
      tooltipContentEl
    );

    // The tooltip describes its trigger, the first control in it, or the
    // tooltip itself, made focusable
    const triggerEl = rootEl.querySelector(focusable);
    if (triggerEl && !tooltipContentEl.contains(triggerEl)) {
      triggerEl.setAttribute("aria-describedby", tooltipId);
    } else {
      rootEl.setAttribute("tabindex", "0");
      rootEl.setAttribute("aria-describedby", tooltipId);
    }

    return rootEl;
  }

  return { Tooltip };
}
