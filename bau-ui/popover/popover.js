import { toPropsAndChildren } from "@grucloud/bau/bau.js";

// A popover: popover(context, options) returns { Popover, open, close }.
// Popover({ triggerEl, contentEl, onClose, ...props }) renders a <dialog>;
// open() shows it under triggerEl, close() closes it. One call of popover()
// is one popover: open() and close() act on the last one Popover rendered.
export default function (context, options) {
  const { bau, css, window } = context;
  const { dialog } = bau.tags;

  const className = css`
    width: fit-content;
    margin: 0;
    background: var(--background-color);
    border: none;
    box-shadow: var(--shadow-m);
    padding: 0rem;
    margin: 0rem;
    /* Fade in and out. "overlay" and "display" keep the dialog on screen
       while it fades out, after close() has already made the page usable */
    transition: opacity 0.3s ease-in-out, overlay 0.3s allow-discrete,
      display 0.3s allow-discrete;
    opacity: 0;
    &[open] {
      opacity: 1;
      @starting-style {
        opacity: 0;
      }
    }
  `;

  // The popover rendered last, and the element it opens under
  let dialogEl;
  let anchorEl;

  // Shows it modal, under its trigger, or above it in the bottom half of the
  // window; on its left in the right half. No higher than the window.
  const open = () => {
    dialogEl.showModal();
    const rectAnchor = anchorEl.getBoundingClientRect();
    const rectDialog = dialogEl.getBoundingClientRect();
    if (rectAnchor.x < window.innerWidth / 2) {
      dialogEl.style.left = rectAnchor.left + "px";
    } else {
      dialogEl.style.left = rectAnchor.right - rectDialog.width + "px";
    }
    if (rectAnchor.y < window.innerHeight / 2) {
      dialogEl.style.top = rectAnchor.top + rectAnchor.height + "px";
      dialogEl.style.height =
        Math.min(
          dialogEl.scrollHeight,
          window.innerHeight - rectAnchor.top - rectAnchor.height
        ) + "px";
    } else {
      dialogEl.style.top =
        Math.max(0, rectAnchor.top - rectDialog.height) + "px";
      if (dialogEl.scrollHeight > rectAnchor.top) {
        dialogEl.style.height = rectAnchor.top + "px";
      }
    }
  };

  // Close at once: a modal dialog makes the rest of the page inert, waiting
  // for the end of the fade out left the page unusable meanwhile (and for
  // ever if the transition did not run). The CSS above does the fade out.
  // No argument: given as an onclick, the event would be its returnValue.
  const close = () => dialogEl.close();

  // triggerEl: the element it opens under; contentEl: what it shows
  function Popover(...args) {
    let [{ contentEl, triggerEl, onClose, ...props }] =
      toPropsAndChildren(args);

    const element = dialog(
      {
        ...props,
        class: ["popover", className, options?.class, props?.class],
        // A click on the backdrop, outside the content
        onclick: (event) => {
          event.target === element && element.close();
        },
        // Closed by a click outside, Escape or close()
        onclose: () => onClose?.call(),
      },
      contentEl
    );

    // The popover open() and close() act on
    dialogEl = element;
    anchorEl = triggerEl;
    return element;
  }

  return { Popover, open, close };
}
