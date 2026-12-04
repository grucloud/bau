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

    // The current position of mouse
    let _x = 0;
    let _y = 0;
    let _panelGroup;
    let _handle;
    let _nextPanel;
    let _nextPanelRect;
    let _previousPanel;
    let _previousPanelRect;

    const isHorizontal = () => direction === "horizontal";

    const mouseMoveHandler = (event) =>
      isHorizontal()
        ? mouseMoveHandlerHorizontal(event)
        : mouseMoveHandlerVertical(event);

    const mouseMoveHandlerHorizontal = (event) => {
      const dx = event.clientX - _x;
      if (_previousPanelRect) {
        _previousPanel.style.width = `${_previousPanelRect.width + dx}px`;
      }
      if (_nextPanelRect) {
        _nextPanel.style.width = `${_nextPanelRect.width - dx}px`;
      }
    };

    const mouseMoveHandlerVertical = (event) => {
      const dy = event.clientY - _y;
      if (_previousPanelRect) {
        _previousPanel.style.height = `${_previousPanelRect.height + dy}px`;
      }
      if (_nextPanelRect) {
        _nextPanel.style.height = `${_nextPanelRect.height - dy}px`;
      }
    };

    const mouseUpHandler = () => {
      _handle && updateValue(_handle);
      _nextPanel = null;
      _previousPanel = null;
      _nextPanelRect = null;
      _previousPanelRect = null;
      _panelGroup.style.cursor = null;
      _panelGroup.style["user-select"] = "auto";
      document.removeEventListener("mousemove", mouseMoveHandler);
      document.removeEventListener("mouseup", mouseUpHandler);
    };

    const mouseDownHandler = (event) => {
      // Get the current mouse position
      _x = event.clientX;
      _y = event.clientY;

      const { target } = event;
      const handleEl = target.closest(".handle");
      _handle = handleEl;
      _panelGroup = target.closest(".resizablePanelGroup");
      _panelGroup.style.cursor = isHorizontal() ? "col-resize" : "row-resize";
      _panelGroup.style["user-select"] = "none";

      _nextPanel = handleEl.nextSibling;
      _previousPanel = handleEl.previousSibling;

      if (_previousPanel) {
        _previousPanelRect = _previousPanel.getBoundingClientRect();
      }
      if (_nextPanel) {
        _nextPanelRect = _nextPanel.getBoundingClientRect();
      }
      document.addEventListener("mousemove", mouseMoveHandler);
      document.addEventListener("mouseup", mouseUpHandler);
    };

    // The keyboard moves the handle too: the arrow keys of its direction
    const keyStep = 10;
    const keys = isHorizontal()
      ? { ArrowLeft: -keyStep, ArrowRight: keyStep }
      : { ArrowUp: -keyStep, ArrowDown: keyStep };

    // The size of the first panel, in percent of both, for the readers
    const sizeOf = (element) => {
      const { width, height } = element.getBoundingClientRect();
      return isHorizontal() ? width : height;
    };
    const updateValue = (handleEl) => {
      const previous = handleEl.previousElementSibling;
      const next = handleEl.nextElementSibling;
      if (!previous || !next) return;
      const total = sizeOf(previous) + sizeOf(next);
      total &&
        handleEl.setAttribute(
          "aria-valuenow",
          String(Math.round((100 * sizeOf(previous)) / total))
        );
    };

    const onkeydown = (event) => {
      const delta = keys[event.key];
      if (!delta) return;
      event.preventDefault();
      const handleEl = event.currentTarget;
      const previous = handleEl.previousElementSibling;
      const next = handleEl.nextElementSibling;
      const property = isHorizontal() ? "width" : "height";
      const previousSize = sizeOf(previous);
      const nextSize = sizeOf(next);
      // Within the two panels
      const move = Math.max(-previousSize, Math.min(nextSize, delta));
      previous.style[property] = `${previousSize + move}px`;
      next.style[property] = `${nextSize - move}px`;
      updateValue(handleEl);
    };

    return div(
      {
        // Reached with Tab, named; its orientation is the one of the line,
        // across the direction of the panels
        tabindex: "0",
        "aria-label": "Resize",
        "aria-orientation": isHorizontal() ? "vertical" : "horizontal",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        onkeydown,
        ...props,
        class: ["handle", direction],
        role: "separator",
        bauMounted: ({ element }) => {
          element.addEventListener("mousedown", mouseDownHandler);
          updateValue(element);
        },
        bauUnmounted: ({ element }) => {
          element.removeEventListener("mousedown", mouseDownHandler);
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
