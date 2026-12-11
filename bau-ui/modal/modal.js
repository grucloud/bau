import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { ofColor } from "../constants.js";

// A modal dialog: modal(context, options) returns { Modal, open, close }.
// Modal(props, ...children) renders the <dialog>; open() shows it, close()
// closes it. One call of modal() is one dialog: open() and close() act on
// the last one Modal rendered.
export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { dialog, div } = bau.tags;
  let dialogEl;

  const className = css`
    margin: auto;
    padding: 1rem;
    box-shadow: var(--shadow-s);
    background-color: var(--background-color);
    border-radius: var(--global-radius);
    min-width: 400px;
    border: 0px;
    overflow: hidden;

    &,
    &::backdrop {
      transition: display 0.3s allow-discrete, overlay 0.3s allow-discrete,
        opacity 0.3s;
      opacity: 0;
    }
    &[open],
    &[open]::backdrop {
      opacity: 1;
      @starting-style {
        opacity: 0;
      }
    }

    > form {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
      max-height: 96vh;
      max-width: 96vw;
      & > header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 1rem;
      }
      & > main,
      > section,
      > article {
        overflow-y: auto;
        flex-grow: 1;
      }
      & > footer {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
      }
    }
    &.sm {
      max-height: 50vh;
      max-width: 50vw;
    }
    &.lg {
      height: 96vh;
      width: 96vw;
    }
    &.modal:is(.plain, .outline, .soft)${ofColor} {
      color: inherit;
    }
  `;

  function Modal(...args) {
    let [
      {
        size = options.size ?? "md",
        variant = options.variant ?? "plain",
        color = options.color ?? "neutral",
        ...props
      },
      children,
    ] = toPropsAndChildren(args);

    // The modal open is in the url, "?modal=" its id: the back button closes
    // it, a link opens it
    const modalName = () => element.id || "modal";
    const inUrl = () =>
      new URLSearchParams(window.location.search).get("modal") == modalName();

    // The url changed: the modal follows
    const onUrlChange = () => {
      if (inUrl() && !element.open) {
        element.showModal();
      } else if (!inUrl() && element.open) {
        element.close();
      }
    };

    const element = dialog(
      {
        ...props,
        bauMounted: (input) => {
          onUrlChange();
          window.addEventListener("popstate", onUrlChange);
          props.bauMounted?.(input);
        },
        bauUnmounted: (input) => {
          window.removeEventListener("popstate", onUrlChange);
          props.bauUnmounted?.(input);
        },
        class: [
          "modal",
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

    // Opened or closed: the url follows, unless it already tells it
    const observer = new MutationObserver((events) => {
      if (!events.some(({ attributeName }) => attributeName == "open")) return;
      if (element.open == inUrl()) return;
      const search = new URLSearchParams(window.location.search);
      if (element.open) {
        search.set("modal", modalName());
      } else {
        search.delete("modal");
      }
      // Without a dangling "?" once the last parameter is removed
      const query = search.toString();
      window.history.pushState(
        "",
        "",
        query ? `?${query}` : window.location.pathname + window.location.hash
      );
    });
    observer.observe(element, { attributes: true });
    // The dialog open() and close() act on
    dialogEl = element;
    return element;
  }

  // Shows the dialog once bau has rendered the states changed before, in a
  // microtask: a content set just before open() is in, its field with
  // autofocus gets the focus, the previous content never shows.
  const open = () => queueMicrotask(() => dialogEl.showModal());
  // Closes it; no argument: given as an onclick, the event would be its
  // returnValue
  const close = () => dialogEl.close();

  return { Modal, open, close };
}
