// A modal dialog: the Modal of bau-ui with the style of the app. The native
// <dialog>, opened with showModal(), keeps the focus in it, closes with
// Escape and gives the focus back to the button that opened it. A click on
// the backdrop closes it too.

import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import modal from "@grucloud/bau-ui/modal";
import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";

// Opens a dialog with a new content. bau renders the content in a
// microtask: showModal() comes in the next one, so that the field with the
// autofocus attribute gets the focus, and the dialog never shows its
// previous content.
export const openDialog = <T>(dialog: HTMLDialogElement, content: State<T | undefined>, value: T) => {
  content.val = value;
  queueMicrotask(() => dialog.showModal());
};

// Closes the dialog of the element of an event, like a button in it
export const closeDialogOf = (event: Event) => (event.currentTarget as Element).closest("dialog")?.close();

// class: an extra class for the dialogs of the factory
export type DialogOptions = { class?: string };

export default function dialog(context: AppContext, options: DialogOptions = {}) {
  const { bau, css } = context;
  const { div } = bau.tags;

  // The colors and sizes of the app, over the ones of bau-ui
  const className = css`
    &.modal {
      position: fixed;
      inset: 0;
      margin: auto;
      width: min(30rem, calc(100% - 2rem));
      min-width: 0;
      overflow: auto;
      max-height: calc(100% - 2rem);
      padding: 0;
      border: none;
      border-radius: var(--radius);
      background-color: var(--surface);
      color: var(--text);
      box-shadow: var(--shadow);
      &::backdrop {
        background-color: var(--backdrop);
      }
      & > .dialog-body {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        padding: 1.5rem;
        @media (min-width: 40rem) {
          padding: 2rem;
        }
      }
      /* A menu under the mobile header, its items edge to edge */
      &.flush {
        margin-top: 5rem;
        width: min(16.5rem, calc(100% - 2rem));
        & > .dialog-body {
          padding: 1rem 0;
        }
      }
      /* The title, and its actions like a menu */
      & header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      /* The buttons: stacked on a phone, side by side on a larger screen */
      & footer {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        @media (min-width: 40rem) {
          flex-direction: row;
          & > * {
            flex: 1;
          }
        }
      }
      & h2 {
        font-size: 1.125rem;
        font-weight: 700;
        line-height: 1.3;
      }
    }
  `;

  const Modal = modal(context, { class: [className, options.class] });

  // Used like the Modal of bau-ui: Dialog({ id, "aria-label" }, ...children)
  // returns the <dialog>, put in the tree of a component, which opens it with
  // showModal(). Its content is driven by states.
  return function Dialog(...args: any[]) {
    const [props, children] = toPropsAndChildren(args);
    return Modal(
      {
        id: "dialog",
        ...props,
        // A click on the dialog itself, not on its body, is on the backdrop
        onclick: (event: MouseEvent) => {
          const dialog = event.currentTarget as HTMLDialogElement;
          if (event.target == dialog) dialog.close();
        },
      },
      div({ class: "dialog-body" }, children),
    );
  };
}
