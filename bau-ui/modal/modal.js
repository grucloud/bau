import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import { Colors } from "../constants.js";

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { dialog, div } = bau.tags;

  const colorsToCss = () =>
    Colors.map(
      (color) =>
        `
&.modal.plain.${color} {
  color: inherit;
}
&.modal.outline.${color} {
  color: inherit;
}
&.modal.soft.${color} {
  color: inherit;
}
&.modal.solid.${color} {
}
`
    ).join("\n");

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
    &.md {
    }
    &.lg {
      height: 96vh;
      width: 96vw;
    }
    ${colorsToCss()}
  `;

  return function Modal(...args) {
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
    const modalName = () => dialogEl.id || "modal";
    const inUrl = () =>
      new URLSearchParams(window.location.search).get("modal") == modalName();

    // The url changed: the modal follows
    const onUrlChange = () => {
      if (inUrl() && !dialogEl.open) {
        dialogEl.showModal();
      } else if (!inUrl() && dialogEl.open) {
        dialogEl.close();
      }
    };

    const dialogEl = dialog(
      {
        ...props,
        bauMounted: () => {
          onUrlChange();
          window.addEventListener("popstate", onUrlChange);
        },
        bauUnmounted: () => {
          window.removeEventListener("popstate", onUrlChange);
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
      if (dialogEl.open == inUrl()) return;
      const search = new URLSearchParams(window.location.search);
      if (dialogEl.open) {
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
    observer.observe(dialogEl, { attributes: true });
    return dialogEl;
  };
}
