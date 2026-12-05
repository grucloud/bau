// A board: its header with the actions, and its columns of tasks. A task is
// dragged to another place of its column or to another column.

import type { AppContext } from "../context";
import type { Board, Column, Task } from "../stores/boardStore";
import boardFormDialog, { type BoardFormInput } from "./boardFormDialog";
import confirmDeleteDialog, { type ConfirmDeleteInput } from "./confirmDeleteDialog";
import { openDialog } from "./dialog";
import Icon from "./icons";
import logo from "./logo";
import menu from "./menu";
import taskFormDialog, { type TaskFormInput } from "./taskFormDialog";
import taskDialog, { type TaskDialogInput } from "./taskDialog";

const columnColors = ["#38bdf8", "#a78bfa", "#34d399", "#fbbf24", "#f472b6", "#60a5fa"];

export default function pageBoard(context: AppContext) {
  const { bau, css, config, stores, router } = context;
  const { section, header, div, h1, h2, h3, p, ul, li, button, a, span } = bau.tags;
  const { board: boardStore } = stores;
  const BoardFormDialog = boardFormDialog(context);
  const TaskFormDialog = taskFormDialog(context);
  const TaskDialog = taskDialog(context);
  const ConfirmDeleteDialog = confirmDeleteDialog(context);

  // The dialogs of the page, opened with openDialog(); a state drives what
  // each one shows. They are in the page, not in the header or the columns,
  // which are rendered again when the board changes.
  const boardFormContent = bau.state<BoardFormInput | undefined>(undefined);
  const boardFormDialogEl = BoardFormDialog({ content: boardFormContent });
  const openBoardForm = (input: BoardFormInput = {}) => openDialog(boardFormDialogEl, boardFormContent, input);

  const taskFormContent = bau.state<TaskFormInput | undefined>(undefined);
  const taskFormDialogEl = TaskFormDialog({ content: taskFormContent });
  const openTaskForm = (input: TaskFormInput) => openDialog(taskFormDialogEl, taskFormContent, input);

  const confirmDeleteContent = bau.state<ConfirmDeleteInput | undefined>(undefined);
  const confirmDeleteDialogEl = ConfirmDeleteDialog({ content: confirmDeleteContent });
  const openConfirmDelete = (input: ConfirmDeleteInput) =>
    openDialog(confirmDeleteDialogEl, confirmDeleteContent, input);

  const taskDialogContent = bau.state<TaskDialogInput | undefined>(undefined);
  const taskDialogEl = TaskDialog({
    content: taskDialogContent,
    onEdit: openTaskForm,
    onDelete: ({ board, task }) =>
      openConfirmDelete({
        title: "Delete this task?",
        message: `Are you sure you want to delete the ‘${task.title}’ task and its subtasks? This action cannot be reversed.`,
        onConfirm: () => boardStore.deleteTask(board.id, task.id),
      }),
  });
  const openTaskDialog = (input: TaskDialogInput) => openDialog(taskDialogEl, taskDialogContent, input);

  const Logo = logo(context);
  const Menu = menu(context);

  const className = css`
    display: flex;
    flex-direction: column;
    height: 100%;
    & > header {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-shrink: 0;
      height: 4rem;
      padding: 0 0.5rem 0 1rem;
      border-bottom: 1px solid var(--line);
      background-color: var(--surface);
      @media (min-width: 40rem) {
        height: var(--header-height);
        padding: 0 1rem 0 1.5rem;
      }
      & .title {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      & h1 {
        min-width: 0;
        font-size: 1.125rem;
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        @media (min-width: 40rem) {
          font-size: 1.25rem;
        }
        @media (min-width: 64rem) {
          font-size: 1.5rem;
        }
      }
      & .boards-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 100%;
        padding: 0;
        border: none;
        background: none;
        font-weight: inherit;
        cursor: pointer;
        & span {
          overflow: hidden;
          text-overflow: ellipsis;
        }
        & svg {
          color: var(--accent);
        }
      }
      & .mobile {
        @media (min-width: 40rem) {
          display: none;
        }
      }
      & .tablet {
        display: none;
        @media (min-width: 40rem) {
          display: block;
        }
      }
      & .add-task .label {
        display: none;
        @media (min-width: 40rem) {
          display: inline;
        }
      }
      & .add-task {
        padding: 0 1.125rem;
        @media (min-width: 40rem) {
          min-height: 3rem;
          padding: 0 1.5rem;
          font-size: 0.9375rem;
        }
      }
    }
    & > .board {
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
    & .columns {
      display: flex;
      gap: 1.5rem;
      width: max-content;
      min-height: 100%;
      padding: 1.5rem 1rem;
      @media (min-width: 40rem) {
        padding: 1.5rem;
      }
    }
    & .column {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      width: 17.5rem;
      & h2 {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--muted);
      }
      & .dot {
        width: 15px;
        height: 15px;
        border-radius: 50%;
      }
    }
    & .tasks {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      min-height: 6rem;
      padding-bottom: 1.5rem;
      border-radius: var(--radius);
      &.empty {
        border: 2px dashed var(--line);
      }
    }
    & .card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      width: 100%;
      padding: 1.5rem 1rem;
      border: none;
      border-radius: var(--radius);
      background-color: var(--surface);
      box-shadow: var(--shadow);
      text-align: left;
      cursor: grab;
      &:hover h3 {
        color: var(--accent);
      }
      & h3 {
        font-size: 0.9375rem;
        font-weight: 700;
        line-height: 1.3;
      }
      & p {
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--muted);
      }
    }
    & .dragging {
      opacity: 0.4;
    }
    /* Where the task dragged would go: before a card, or at the end */
    & li[data-task] {
      position: relative;
    }
    & .drop-before::before,
    & .drop-end::after {
      content: "";
      height: 4px;
      border-radius: 2px;
      background-color: var(--accent);
    }
    & .drop-before::before {
      position: absolute;
      inset: -0.75rem 0 auto;
    }
    & .drop-end::after {
      margin-top: -0.75rem;
    }
    & .new-column {
      width: 17.5rem;
      margin-top: 2.5rem;
      border: none;
      border-radius: var(--radius);
      background: var(--column-new);
      color: var(--muted);
      font-size: 1.5rem;
      font-weight: 700;
      cursor: pointer;
      &:hover {
        color: var(--accent);
      }
    }
    & .empty-board {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      min-height: 100%;
      padding: 2rem 1rem;
      text-align: center;
      & p {
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--muted);
      }
    }
  `;

  // Drag and drop: the task dragged, and where it would go, in a column,
  // before a task or at the end
  const dragged = bau.state<string | undefined>(undefined);
  const dropAt = bau.state<{ columnId: string; beforeId?: string } | undefined>(undefined);

  const subtasksDone = (task: Task) =>
    !task.subtasks.length
      ? "No subtasks"
      : `${task.subtasks.filter(({ isCompleted }) => isCompleted).length} of ${task.subtasks.length} subtasks`;

  const Card = (board: Board, task: Task) =>
    li(
      {
        draggable: "true",
        "data-task": task.id,
        // bau renders it at the next frame, after the drag image is taken
        class: () => [dragged.val == task.id ? "dragging" : "", dropAt.val?.beforeId == task.id ? "drop-before" : ""],
        ondragstart: (event: DragEvent) => {
          dragged.val = task.id;
          event.dataTransfer?.setData("text/plain", task.id);
          if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
        },
        ondragend: () => {
          dragged.val = undefined;
          dropAt.val = undefined;
        },
      },
      button(
        { type: "button", class: "card", onclick: () => openTaskDialog({ board, task }) },
        h3(task.title),
        p(subtasksDone(task)),
      ),
    );

  // The task before which the drop goes, from the middle of the cards of the
  // list of the event; none for the end of the column
  const dropBefore = (event: DragEvent) =>
    ([...(event.currentTarget as HTMLElement).children] as HTMLElement[])
      .filter((card) => card.dataset.task != dragged.val)
      .find((card) => {
        const { top, height } = card.getBoundingClientRect();
        return event.clientY < top + height / 2;
      })?.dataset.task;

  const Column = (board: Board, column: Column, index: number) => {
    const titleId = `column-${column.id}`;
    return section(
      { class: "column" },
      h2(
        { id: titleId },
        span({ class: "dot", style: `background-color: ${columnColors[index % columnColors.length]}` }),
        `${column.name} (${column.tasks.length})`,
      ),
      ul(
        {
          class: () => [
            "tasks",
            column.tasks.length ? "" : "empty",
            dropAt.val?.columnId == column.id && !dropAt.val.beforeId ? "drop-end" : "",
          ],
          role: "list",
          "aria-labelledby": titleId,
          ondragover: (event: DragEvent) => {
            if (!dragged.val) return;
            event.preventDefault();
            const beforeId = dropBefore(event);
            if (dropAt.val?.columnId != column.id || dropAt.val.beforeId != beforeId) {
              dropAt.val = { columnId: column.id, beforeId };
            }
          },
          ondrop: (event: DragEvent) => {
            const taskId = dragged.val;
            if (!taskId) return;
            event.preventDefault();
            // The index in the column, without the task dragged
            const others = column.tasks.filter(({ id }) => id != taskId);
            const beforeId = dropBefore(event);
            const index = beforeId ? others.findIndex(({ id }) => id == beforeId) : others.length;
            dragged.val = undefined;
            dropAt.val = undefined;
            boardStore.moveTask(board.id, taskId, column.id, index);
          },
        },
        column.tasks.map((task) => Card(board, task)),
      ),
    );
  };

  const EmptyBoard = (board: Board) =>
    div(
      { class: "empty-board" },
      p("This board is empty. Create a new column to get started."),
      button(
        {
          type: "button",
          class: "btn btn-primary btn-lg",
          onclick: () => openBoardForm({ board, addColumn: true }),
        },
        "+ Add New Column",
      ),
    );

  const NoBoard = (boardId?: string) =>
    div(
      { class: "empty-board" },
      boardId
        ? [
            p("This board doesn't exist."),
            a({ class: "btn btn-primary btn-lg", href: `${config.base}/` }, "Go to the first board"),
          ]
        : [
            p("There is no board yet. Create one to get started."),
            button(
              { type: "button", class: "btn btn-primary btn-lg", onclick: () => openBoardForm() },
              "+ Create New Board",
            ),
          ],
    );

  const Header = (board?: Board) =>
    header(
      div(
        { class: "title" },
        div({ class: "mobile" }, Logo({ markOnly: true })),
        h1(
          { class: "mobile" },
          button(
            {
              type: "button",
              class: "boards-button",
              "aria-haspopup": "dialog",
              onclick: () => context.openBoardsMenu(),
            },
            span(board?.name ?? "Kanban"),
            Icon("chevronDown", 16),
          ),
        ),
        h1({ class: "tablet", id: "board-title" }, board?.name ?? "Kanban"),
      ),
      board
        ? [
            button(
              {
                type: "button",
                class: "btn btn-primary add-task",
                "aria-label": "Add New Task",
                disabled: !board.columns.length,
                onclick: () => openTaskForm({ board }),
              },
              Icon("plus", 12),
              span({ class: "label" }, "Add New Task"),
            ),
            Menu({
              label: "Board actions",
              items: [
                { label: "Edit Board", onclick: () => openBoardForm({ board }) },
                {
                  label: "Delete Board",
                  danger: true,
                  onclick: () =>
                    openConfirmDelete({
                      title: "Delete this board?",
                      message: `Are you sure you want to delete the ‘${board.name}’ board? This action will remove all columns and tasks and cannot be reversed.`,
                      onConfirm: () => {
                        boardStore.deleteBoard(board.id);
                        router.navigate("/");
                      },
                    }),
                },
              ],
            }),
          ]
        : [],
    );

  return function PageBoard({ boardId }: { boardId?: string } = {}) {
    // The board of the path, else the first board
    const getBoard = () => (boardId ? boardStore.getBoard(boardId) : boardStore.boards.val[0]);
    return section(
      { class: className, "aria-labelledby": "board-title" },
      () => Header(getBoard()),
      div({ class: "board" }, () => {
        const board = getBoard();
        if (!board) return NoBoard(boardId);
        if (!board.columns.length) return EmptyBoard(board);
        return div(
          { class: "columns" },
          board.columns.map((column, index) => Column(board, column, index)),
          button(
            { type: "button", class: "new-column", onclick: () => openBoardForm({ board, addColumn: true }) },
            "+ New Column",
          ),
        );
      }),
      boardFormDialogEl,
      taskFormDialogEl,
      taskDialogEl,
      confirmDeleteDialogEl,
    );
  };
}
