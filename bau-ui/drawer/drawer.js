import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { focusable } from "../utils/control.js";

export default function (context, options) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const className = css`
    position: fixed;
    top: 80px;
    left: 0px;
    z-index: 2;
    & .overlay {
      position: fixed;
      visibility: hidden;
      z-index: -1;
      opacity: 0;
      background-color: var(--background-color);
      top: 0;
      left: 0;
      height: 100%;
      width: 100%;
      transition: opacity var(--transition-fast) ease-out;
    }
    & .overlay-open {
      visibility: visible;
      z-index: 1;
      opacity: 0.5;
    }
    & .content {
      transform: translate(-100%, 0px);
      z-index: 2;
      position: absolute;
      box-shadow: var(--shadow-m);
      background-color: var(--background-color);
      top: 0;
      left: 0;
      transition: transform var(--transition-fast) ease-out;
    }
    & .content-open {
      transform: translate(0%, 0px);
      z-index: 2;
      position: absolute;
      box-shadow: var(--shadow-m);
      background-color: var(--background-color);
      top: 0;
      left: 0;
      transition: transform var(--transition-fast) ease-out;
    }
  `;

  function Drawer(...args) {
    let [{ color, variant = "outline", size, openState, ...props }, children] =
      toPropsAndChildren(args);
    // The element focused when the drawer opened, focused again when it
    // closes
    let openerEl;
    const onOpenChange = (element, open) => {
      if (open) {
        openerEl = document.activeElement;
        requestAnimationFrame(() => element.querySelector(focusable)?.focus());
      } else if (element.contains(document.activeElement)) {
        openerEl?.focus();
      }
    };

    // Open, Tab goes round the content: from the last element to the first,
    // with Shift from the first to the last. The page under the overlay is out
    // of reach.
    const keepFocusIn = (event) => {
      const elements = [
        ...event.currentTarget
          .querySelector(".content")
          .querySelectorAll(focusable),
      ].filter((element) => !element.disabled);
      const [first, last] = [elements[0], elements.at(-1)];
      const [from, to] = event.shiftKey ? [first, last] : [last, first];
      if (document.activeElement == from) {
        event.preventDefault();
        to.focus();
      }
    };

    return div(
      {
        class: [className, options?.class, props.class],
        // Closed, the drawer is inert: the keys come from it open
        onkeydown: (event) => {
          if (event.key == "Escape") {
            openState.val = false;
          } else if (event.key == "Tab") {
            keepFocusIn(event);
          }
        },
      },
      // Overlay
      div({
        class: () => ["overlay", openState.val && "overlay-open"],
        onclick: () => {
          openState.val = false;
        },
      }),
      // Content
      div(
        {
          ...props,
          class: () => ["content", openState.val && "content-open"],
          // Closed: out of the screen, of the Tab order and of the readers
          inert: ({ element }) => {
            const open = openState.val;
            onOpenChange(element, open);
            return !open;
          },
        },
        children
      )
    );
  }

  return { Drawer };
}
