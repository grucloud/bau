// A modal dialog: the Modal of bau-ui with the style of the app. The native
// <dialog>, opened modal, keeps the focus in it, closes with Escape and gives
// the focus back to the button that opened it. A click on the backdrop closes
// it too.

import { toPropsAndChildren } from "@grucloud/bau/bau.js";
import modal from "@grucloud/bau-ui/modal";
import type { AppContext } from "../context";

// class: an extra class for the dialogs of the factory
export type DialogOptions = { class?: string };

// One dialog: dialog(context, options) returns { Dialog, open, close }, like
// the modal of bau-ui. open() shows it once bau has rendered the states
// changed before: its content, set just before, is in, and the field with the
// autofocus attribute gets the focus.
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

  const { Modal, open, close } = modal(context, { class: [className, options.class] });

  // Used like the Modal of bau-ui: Dialog({ id, "aria-label" }, ...children)
  // returns the <dialog>, put in the tree of the component that opens it.
  // Its content is driven by states.
  function Dialog(...args: any[]) {
    const [props, children] = toPropsAndChildren(args);
    return Modal(
      {
        id: "dialog",
        ...props,
        // A click on the dialog itself, not on its body, is on the backdrop
        onclick: (event: MouseEvent) => {
          if (event.target == event.currentTarget) close();
        },
      },
      div({ class: "dialog-body" }, children),
    );
  }

  return { Dialog, open, close };
}
