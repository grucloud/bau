// The dialog asking before deleting a board or a task.

import type { AppContext } from "../context";
import dialog from "./dialog";

export type ConfirmDeleteInput = { title: string; message: string; onConfirm: () => void };

export default function confirmDeleteDialog(context: AppContext) {
  const { bau } = context;
  const { h2, p, div, button, form, header, footer } = bau.tags;
  const { Dialog, open, close } = dialog(context);
  // What the dialog asks, set as it opens
  const content = bau.state<ConfirmDeleteInput | undefined>(undefined);

  // The buttons submit the form: with method "dialog", that closes the dialog
  const Content = ({ title, message, onConfirm }: ConfirmDeleteInput) =>
    form(
      { method: "dialog", style: "display: contents" },
      header(h2({ style: "color: var(--danger)" }, title)),
      p({ style: "color: var(--muted); line-height: 1.8" }, message),
      footer(
        button({ type: "submit", class: "btn btn-danger", onclick: onConfirm }, "Delete"),
        // The safe choice has the focus
        button({ type: "submit", class: "btn btn-secondary", autofocus: true }, "Cancel"),
      ),
    );

  function ConfirmDeleteDialog() {
    return Dialog(
      { id: "confirm-delete", "aria-label": () => content.val?.title ?? "" },
      // Rendered when content changes only: bind, with its dependency given, doesn't
      // track the states read while rendering, like the boards behind a task
      bau.bind({
        deps: [content],
        render: () => (value: ConfirmDeleteInput) => (value ? Content(value) : div()),
      }),
    );
  }

  // The dialog, and its control: open(input) asks with its title and message
  const openWith = (input: ConfirmDeleteInput) => {
    content.val = input;
    open();
  };
  return { ConfirmDeleteDialog, open: openWith, close };
}
