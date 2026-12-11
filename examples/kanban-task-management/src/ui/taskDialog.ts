// The dialog of a task: its description, its subtasks to check, and its status, to move
// it to another column. Its menu edits or deletes it.

import type { AppContext } from "../context";
import type { Board, Task } from "../stores/boardStore";
import dialog from "./dialog";
import menu from "./menu";

export type TaskDialogInput = { board: Board; task: Task };

export default function taskDialog(context: AppContext) {
  const { bau, css, stores } = context;
  const { div, header, h2, p, h3, ul, li, label, input, span, select, option } = bau.tags;
  const { board: boardStore } = stores;
  const { Dialog, open, close } = dialog(context);
  // The task the dialog shows, set as it opens
  const content = bau.state<TaskDialogInput | undefined>(undefined);
  const { Menu } = menu(context);

  const className = css`
    display: contents;
    /* The menu button aligned on the edge of the dialog */
    & > header {
      margin-right: -0.75rem;
    }
    & .description {
      color: var(--muted);
      line-height: 1.8;
    }
    & h3 {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 1rem;
    }
    & .subtasks {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .subtask {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      border-radius: 0.25rem;
      background-color: var(--bg);
      font-weight: 700;
      font-size: 0.75rem;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
      }
      & input {
        width: 1rem;
        height: 1rem;
        margin: 0;
        accent-color: var(--accent);
        flex-shrink: 0;
        cursor: pointer;
      }
      &:has(input:checked) span {
        text-decoration: line-through;
        color: var(--muted);
      }
    }
  `;

  // Rendered once each time the dialog opens: checking a subtask doesn't
  // render it again, which would lose the focus
  const Content = (
    { board, task }: TaskDialogInput,
    { onEdit, onDelete }: { onEdit: (input: TaskDialogInput) => void; onDelete: (input: TaskDialogInput) => void },
  ) => {
    const column = boardStore.findTask(board, task.id)?.column;
    const done = bau.state(task.subtasks.filter(({ isCompleted }) => isCompleted).length);

    return div(
      { class: className },
      header(
        h2(task.title),
        Menu({
          label: "Task actions",
          items: [
            {
              label: "Edit Task",
              onclick: () => {
                close();
                // The task as it is now, its subtasks maybe checked since
                const current = boardStore.getBoard(board.id);
                const found = current && boardStore.findTask(current, task.id);
                if (current && found) onEdit({ board: current, task: found.task });
              },
            },
            {
              label: "Delete Task",
              danger: true,
              onclick: () => {
                close();
                onDelete({ board, task });
              },
            },
          ],
        }),
      ),
      task.description ? p({ class: "description" }, task.description) : p({ class: "description" }, "No description."),
      task.subtasks.length
        ? div(
            h3(() => `Subtasks (${done.val} of ${task.subtasks.length})`),
            ul(
              { class: "subtasks", role: "list" },
              task.subtasks.map((subtask) =>
                li(
                  label(
                    { class: "subtask" },
                    input({
                      type: "checkbox",
                      checked: subtask.isCompleted,
                      onchange: (event: Event) => {
                        const checked = (event.target as HTMLInputElement).checked;
                        done.val += checked ? 1 : -1;
                        boardStore.setSubtask(board.id, task.id, subtask.id, checked);
                      },
                    }),
                    span(subtask.title),
                  ),
                ),
              ),
            ),
          )
        : div(),
      div(
        { class: "field" },
        label({ for: "task-dialog-status" }, "Current Status"),
        select(
          {
            id: "task-dialog-status",
            class: "select",
            onchange: (event: Event) =>
              boardStore.moveTask(board.id, task.id, (event.target as HTMLSelectElement).value),
          },
          board.columns.map(({ id, name }) => option({ value: id, selected: id == column?.id }, name)),
        ),
      ),
    );
  };

  // onEdit and onDelete open the dialogs of the board page: this one closes first
  function TaskDialog({
    onEdit,
    onDelete,
  }: {
    onEdit: (input: TaskDialogInput) => void;
    onDelete: (input: TaskDialogInput) => void;
  }) {
    return Dialog(
      { id: "task-dialog", "aria-label": () => content.val?.task.title ?? "" },
      // Rendered when content changes only: bind, with its dependency given, doesn't
      // track the states read while rendering, like the boards behind a task
      bau.bind({
        deps: [content],
        render: () => (value: TaskDialogInput) => (value ? Content(value, { onEdit, onDelete }) : div()),
      }),
    );
  }

  // The dialog, and its control: open(input) shows the task
  const openWith = (input: TaskDialogInput) => {
    content.val = input;
    open();
  };
  return { TaskDialog, open: openWith, close };
}
