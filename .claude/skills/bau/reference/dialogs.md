# Dialogs

Use the `modal` of bau-ui: `modal(context, options)` returns `{ Modal, open, close }`, one dialog per call. `Modal({ id, "aria-label" }, ...children)` renders the `<dialog>`; `open()` shows it once bau has rendered the states changed before (a content set just before is in, and its `autofocus` field gets the focus); `close()` closes it. An app may wrap it with its style in a `dialog(context, options)` factory returning `{ Dialog, open, close }` (`modal(context, { class: [className, options.class] })`). Inside, a `header` holds the title (and its actions, like a menu) and a `footer` the buttons.

- The dialog is declared in the tree of the component that opens it, outside any part that re-renders (not in a header or a list rebuilt when the data changes). No `bau.state` for open / closed, no `showModal()`, `requestAnimationFrame` or `closest("dialog")`: `open()` and `close()`.
- The factory of a dialog keeps a `bau.state` of its content (the task to show, the board to edit) and returns the component with its control, `open(value)` setting the content then opening it:

```ts
export default function taskDialog(context: AppContext) {
  const { bau } = context;
  const { div, form, header, footer, h2, button } = bau.tags;
  const { Dialog, open, close } = dialog(context);
  // The task the dialog shows, set as it opens
  const content = bau.state<TaskDialogInput | undefined>(undefined);
  const Content = (input: TaskDialogInput, { onEdit }: { onEdit: (input: TaskDialogInput) => void }) =>
    form(
      { method: "dialog", style: "display: contents" },
      header(h2(input.task.title), button({ type: "button", onclick: () => { close(); onEdit(input); } }, "Edit")),
      // ...
      footer(button({ type: "submit" }, "Close")),
    );

  function TaskDialog({ onEdit }: { onEdit: (input: TaskDialogInput) => void }) {
    return Dialog(
      { id: "task-dialog", "aria-label": () => content.val?.task.title ?? "" },
      // Re-rendered when content changes only
      bau.bind({ deps: [content], render: () => (value: TaskDialogInput) => (value ? Content(value, { onEdit }) : div()) }),
    );
  }

  const openWith = (input: TaskDialogInput) => {
    content.val = input;
    open();
  };
  return { TaskDialog, open: openWith, close };
}

// In the parent
const taskView = taskDialog(context);
const taskDialogEl = taskView.TaskDialog({ onEdit: taskForm.open });
// ...
button({ onclick: () => taskView.open({ board, task }) }, task.title);
```

- Render the content with `bau.bind({ deps: [content], render })`, not `() => content.val ? ...`: data from a store passed in `content` would subscribe the dialog to the store, which would re-render it, and lose the focus, on each change.
- A dialog that opens another one (edit from a task view) closes itself with its `close()`, then the parent opens the next one through callbacks (`onEdit`, `onDelete`).
- A component rendered both in a dialog and elsewhere (boards nav in a menu dialog and in the sidebar) takes an `onClose` callback: the dialog's `close`, none elsewhere.
