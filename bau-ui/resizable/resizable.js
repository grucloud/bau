import { toPropsAndChildren } from "@grucloud/bau/bau.js";

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { section, article, div } = bau.tags;
  const { document } = window;
  const { direction = "horizontal" } = options;
  const className = css`
    & .resizablePanel {
      box-sizing: border-box;
    }
    & .handle {
      position: relative;
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
      width: 1px;
      cursor: col-resize;
      display: flex;
      justify-content: center;
      align-items: center;
      &::after {
        content: "";
        position: absolute;
        background-color: var(--color-emphasis-100);
      }
    }
    & .horizontal {
      width: 1rem;
      cursor: col-resize;
      &::after {
        height: 100%;
        width: 1px;
      }
    }
    & .vertical {
      height: 1rem;
      width: 100%;
      cursor: row-resize;
      &::after {
        height: 1px;
        width: 100%;
      }
    }
  `;

  function PanelGroup(...args) {
    let [props, children] = toPropsAndChildren(args);

    return section(
      {
        ...props,
        class: ["resizablePanelGroup", props?.class, options?.class, className],
      },
      children
    );
  }

  function Panel(...args) {
    let [props, children] = toPropsAndChildren(args);

    return article(
      {
        ...props,
        class: ["resizablePanel", props?.class],
      },
      children
    );
  }

  function Handle(...args) {
    let [props, children] = toPropsAndChildren(args);
    const horizontal = direction === "horizontal";
    const property = horizontal ? "width" : "height";
    const sizeOf = (element) =>
      element ? element.getBoundingClientRect()[property] : 0;
    const panelsOf = (handleEl) => [
      handleEl.previousElementSibling,
      handleEl.nextElementSibling,
    ];

    // The size of the first panel, in percent of both, for the readers
    const updateValue = (handleEl) => {
      const [previous, next] = panelsOf(handleEl);
      const total = sizeOf(previous) + sizeOf(next);
      previous &&
        next &&
        total &&
        handleEl.setAttribute(
          "aria-valuenow",
          String(Math.round((100 * sizeOf(previous)) / total))
        );
    };

    // The panels around the handle: their sizes, given, moved by delta
    const resize = (handleEl, [previousSize, nextSize], delta) => {
      const [previous, next] = panelsOf(handleEl);
      if (previous) previous.style[property] = `${previousSize + delta}px`;
      if (next) next.style[property] = `${nextSize - delta}px`;
      updateValue(handleEl);
    };

    // A drag: the moves and the release are on the document, the pointer
    // leaves the handle
    const onmousedown = (event) => {
      const handleEl = event.currentTarget;
      const groupEl = handleEl.closest(".resizablePanelGroup");
      const positionOf = (event) =>
        horizontal ? event.clientX : event.clientY;
      const start = positionOf(event);
      const sizes = panelsOf(handleEl).map(sizeOf);
      const onmousemove = (event) =>
        resize(handleEl, sizes, positionOf(event) - start);
      const onmouseup = () => {
        groupEl.style.cursor = null;
        groupEl.style.userSelect = "auto";
        document.removeEventListener("mousemove", onmousemove);
        document.removeEventListener("mouseup", onmouseup);
      };
      groupEl.style.cursor = horizontal ? "col-resize" : "row-resize";
      groupEl.style.userSelect = "none";
      document.addEventListener("mousemove", onmousemove);
      document.addEventListener("mouseup", onmouseup);
    };

    // The keyboard moves the handle too: the arrow keys of its direction,
    // within the two panels
    const keyStep = 10;
    const keys = horizontal
      ? { ArrowLeft: -keyStep, ArrowRight: keyStep }
      : { ArrowUp: -keyStep, ArrowDown: keyStep };
    const onkeydown = (event) => {
      const delta = keys[event.key];
      if (!delta) return;
      event.preventDefault();
      const handleEl = event.currentTarget;
      const sizes = panelsOf(handleEl).map(sizeOf);
      resize(handleEl, sizes, Math.max(-sizes[0], Math.min(sizes[1], delta)));
    };

    return div(
      {
        // Reached with Tab, named; its orientation is the one of the line,
        // across the direction of the panels
        tabindex: "0",
        "aria-label": "Resize",
        "aria-orientation": horizontal ? "vertical" : "horizontal",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        onkeydown,
        onmousedown,
        ...props,
        class: ["handle", direction],
        role: "separator",
        bauMounted: (input) => {
          updateValue(input.element);
          props.bauMounted?.(input);
        },
      },
      children
    );
  }

  return {
    PanelGroup,
    Panel,
    Handle,
  };
}
