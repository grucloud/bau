import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { controlIn, onkeydownButton } from "../utils/control.js";

// The ids of the contents, for aria-controls
let contentCount = 0;

export default function (context, options = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const className = css`
    overflow: hidden;
    background-color: inherit;
    display: flex;
    flex-direction: column;
    & .header {
      display: flex;
      align-items: center;
      background-color: inherit;
      &::before {
        padding: 0.5rem;
        transition: transform var(--transition-fast) linear;
        line-height: 1rem;
      }
      &.close::before {
        content: "\u203A";
        padding: 0.5rem;
      }
      &.open::before {
        content: "\u203A";
        padding: 0.5rem;
        transform: rotate(90deg);
      }
    }
    & .content {
      background-color: inherit;
      will-change: height;
      transition: height var(--transition-fast) ease-out;
      /* Clipped while it opens or closes: not a scroll area, which the
         keyboard would stop on */
      overflow: hidden;
    }
  `;

  const collapseOrExpandSection = ({ element, open }) => {
    if (element.scrollHeight == 0) return;
    open ? expandSection(element) : collapseSection(element);
  };

  function collapseSection(element) {
    element.style.height = element.scrollHeight + "px";
    const animationEndHandler = () => {
      element.removeEventListener("transitionend", animationEndHandler);
    };
    element.addEventListener("transitionend", animationEndHandler);
    window.requestAnimationFrame(() => {
      element.style.height = "0px";
    });
  }

  function expandSection(element) {
    const animationEndHandler = () => {
      element.removeEventListener("transitionend", animationEndHandler);
      element.style.height = null;
    };
    element.addEventListener("transitionend", animationEndHandler);
    element.style.height = element.scrollHeight + "px";
  }

  return function Collapsible(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        Header,
        Content,
        expanded = false,
        // Open or closed: a state of the caller, like an accordion, or its own
        openState = bau.state(expanded),
        onToggle,
        ...props
      },
    ] = toPropsAndChildren(args);

    const contentId = `collapsible-content-${++contentCount}`;
    const toggle = () => {
      openState.val = !openState.val;
      onToggle?.({ open: openState.val });
    };

    // The keyboard reaches the header through its control, a button or a
    // link, which tells whether the content is shown. A header without one,
    // a text, is the button itself. A button first: a header with a link and
    // a button to expand, like a menu.
    const headerContent = Header();
    const control =
      Content &&
      (controlIn(headerContent, "button") ??
        controlIn(headerContent, "button, a[href]"));
    if (control) {
      control.setAttribute("aria-controls", contentId);
      bau.derive(() =>
        control.setAttribute("aria-expanded", String(openState.val))
      );
    }
    const headerButtonProps = Content &&
      !control && {
        role: "button",
        tabindex: "0",
        "aria-controls": contentId,
        "aria-expanded": () => String(openState.val),
        onkeydown: onkeydownButton(toggle),
      };

    return div(
      {
        ...props,
        class: ["collapsible", size, className, options?.class, props?.class],
      },
      div(
        {
          ...headerButtonProps,
          class: () => [
            "header",
            Content ? (openState.val ? "open" : "close") : "",
          ],
          onclick: (event) => {
            toggle();
            // A collapsible in a collapsible: only the one clicked
            event.stopPropagation();
          },
        },
        headerContent
      ),
      div(
        {
          id: contentId,
          class: "content",
          // Closed: out of the Tab order and of the screen readers
          inert: () => !openState.val,
          bauMounted: ({ element }) => {
            !openState.val && (element.style.height = "0px");
          },
          "data-open": ({ element }) => {
            collapseOrExpandSection({ element, open: openState.val });
            return openState.val;
          },
        },
        Content && Content()
      )
    );
  };
}
