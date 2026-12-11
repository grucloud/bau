const MAX_ZOOM = 8;
// A drag of more than this, in px, is not a click
const DRAG_DISTANCE = 4;
// The id of the description of each image
let count = 0;

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { div, img, span } = bau.tags;

  const className = css`
    /* The image in the middle, while smaller than the frame */
    display: flex;
    position: relative;
    overflow: auto;
    overscroll-behavior: contain;
    height: 20rem;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    cursor: zoom-in;
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    &.zoomed {
      cursor: grab;
    }
    &.dragging {
      cursor: grabbing;
    }
    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: -2px;
    }
    & img {
      display: block;
      flex-shrink: 0;
      margin: auto;
      max-width: none;
      user-select: none;
    }
    /* Read by the screen readers only */
    & :is(.status, .hint) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `;

  function ZoomableImage({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    src,
    // The text of the image, and the name of its frame
    alt,
    ...props
  }) {
    // The zoom, 1 fits the image in its frame, at most its own size
    let zoom = 1;
    // The size of the image shown at zoom 1: its natural size times fit
    let fit = 1;
    let natural;
    // The drag of the mouse: { pointerId, x, y, left, top }
    let drag;
    // A drag ends with a click: not a zoom
    let dragged = false;
    const zoomed = bau.state(false);
    const dragging = bau.state(false);
    const percent = bau.state(100);
    let observer;
    const hintId = `zoomable-image-hint-${++count}`;

    // The size of the image, at once: the scroll is set from it
    const apply = () => {
      image.style.width = `${natural.width * fit * zoom}px`;
      image.style.height = `${natural.height * fit * zoom}px`;
      zoomed.val = zoom > 1;
      percent.val = Math.round(zoom * 100);
    };

    // Fits the image in its frame, its size or the image loaded changed
    const refit = () => {
      if (!natural) return;
      const { clientWidth, clientHeight } = element;
      fit = Math.min(
        1,
        clientWidth / natural.width,
        clientHeight / natural.height
      );
      zoom = 1;
      apply();
    };

    // Zooms, the point of the image at x, y in the page staying there; the
    // middle of the frame by default
    const changeZoom = ({ value, x, y }) => {
      const next = Math.min(MAX_ZOOM, Math.max(1, value));
      if (!natural || next == zoom) return;
      const bounds = element.getBoundingClientRect();
      const pointX =
        x === undefined
          ? element.clientWidth / 2
          : x - bounds.left - element.clientLeft;
      const pointY =
        y === undefined
          ? element.clientHeight / 2
          : y - bounds.top - element.clientTop;
      // The point in the image, in px of the image at zoom 1
      const imageX = (element.scrollLeft + pointX - image.offsetLeft) / zoom;
      const imageY = (element.scrollTop + pointY - image.offsetTop) / zoom;
      zoom = next;
      apply();
      element.scrollLeft = image.offsetLeft + imageX * zoom - pointX;
      element.scrollTop = image.offsetTop + imageY * zoom - pointY;
    };

    // Zoomed in, or fitted
    const toggle = () => changeZoom({ value: zoom > 1 ? 1 : 2 });
    const keys = {
      Enter: toggle,
      " ": toggle,
      "+": () => changeZoom({ value: zoom * 1.5 }),
      "=": () => changeZoom({ value: zoom * 1.5 }),
      "-": () => changeZoom({ value: zoom / 1.5 }),
      0: () => changeZoom({ value: 1 }),
    };

    const endDrag = (event) => {
      if (drag?.pointerId !== event.pointerId) return;
      drag = undefined;
      dragging.val = false;
    };

    const image = img({
      src,
      alt,
      draggable: false,
      onload: () => {
        natural = { width: image.naturalWidth, height: image.naturalHeight };
        refit();
      },
    });

    const element = div(
      {
        role: "region",
        "aria-label": `${alt}, zoomable image`,
        // Zoomed with the keyboard, scrolled with the arrows
        tabindex: 0,
        "aria-describedby": hintId,
        ...props,
        class: () => [
          "zoomableImage",
          className,
          color,
          variant,
          size,
          zoomed.val && "zoomed",
          dragging.val && "dragging",
          options.class,
          props.class,
        ],
        onclick: (event) => {
          if (dragged) {
            dragged = false;
            return;
          }
          // A double click: the first one did it
          if (event.detail > 1) return;
          changeZoom({
            value: zoom > 1 ? 1 : 2,
            x: event.clientX,
            y: event.clientY,
          });
        },
        // A pinch of a trackpad is a wheel with ctrlKey: not the zoom of the
        // page. A wheel alone scrolls.
        onwheel: (event) => {
          if (!event.ctrlKey || !event.deltaY) return;
          event.preventDefault();
          changeZoom({
            value: zoom * Math.exp(-event.deltaY * 0.01),
            x: event.clientX,
            y: event.clientY,
          });
        },
        onkeydown: (event) => {
          if (event.ctrlKey || event.metaKey || event.altKey) return;
          const go = keys[event.key];
          if (!go) return;
          event.preventDefault();
          event.repeat || go();
        },
        // Zoomed, the mouse drags the image
        onpointerdown: (event) => {
          dragged = false;
          if (event.pointerType != "mouse" || event.button != 0 || zoom == 1)
            return;
          drag = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: element.scrollLeft,
            top: element.scrollTop,
          };
          element.setPointerCapture(event.pointerId);
          dragging.val = true;
        },
        onpointermove: (event) => {
          if (drag?.pointerId !== event.pointerId) return;
          const dx = event.clientX - drag.x;
          const dy = event.clientY - drag.y;
          if (Math.hypot(dx, dy) > DRAG_DISTANCE) dragged = true;
          element.scrollLeft = drag.left - dx;
          element.scrollTop = drag.top - dy;
        },
        onpointerup: endDrag,
        onlostpointercapture: endDrag,
        // Its frame resized: fitted again
        bauMounted: (input) => {
          observer = new window.ResizeObserver(refit);
          observer.observe(element);
          props.bauMounted?.(input);
        },
        bauUnmounted: (input) => {
          observer.disconnect();
          props.bauUnmounted?.(input);
        },
      },
      image,
      span(
        { id: hintId, class: "hint" },
        "Enter or click to zoom in or fit, + and - to zoom, 0 to fit. Ctrl and scroll, or pinch, to zoom; drag to pan."
      ),
      span(
        { class: "status", "aria-live": "polite" },
        () => `${percent.val}% zoom`
      )
    );
    return element;
  }

  return { ZoomableImage };
}
