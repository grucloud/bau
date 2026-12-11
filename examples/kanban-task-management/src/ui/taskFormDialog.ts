// The dialog to add a task to a board, or to edit one: its title, description,
// subtasks and status (its column).

import type { AppContext } from "../context";
import type { Board, Task } from "../stores/boardStore";
import dialog from "./dialog";
import { validate } from "./fieldError";
import listField, { listFieldInputs } from "./listField";
import textField from "./textField";

// task: the task to edit, else a new task of the board
export type TaskFormInput = { board: Board; task?: Task };

type TaskFormElements = HTMLFormControlsCollection & {
  title: HTMLInputElement;
  description: HTMLTextAreaElement;
  status: HTMLSelectElement;
};

export default function taskFormDialog(context: AppContext) {
  const { bau, stores } = context;
  const { form, h2, button, div, label, select, option, header, footer } = bau.tags;
  const { board: boardStore } = stores;
  const { Dialog, open, close } = dialog(context);
  // What the dialog shows, set as it opens
  const content = bau.state<TaskFormInput | undefined>(undefined);
  const { TextField } = textField(context);
  const { ListField } = listField(context);

  // The form, made again each time the dialog opens
  const Form = ({ board, task }: TaskFormInput) => {
    const title = task ? "Edit Task" : "Add New Task";
    const currentColumn = task ? boardStore.findTask(board, task.id)?.column : board.columns[0];
    const Status = () =>
      select(
        { id: "task-status", name: "status", class: "select" },
        board.columns.map((column) =>
          option({ value: column.id, selected: column.id == currentColumn?.id }, column.name),
        ),
      );

    const onsubmit = (event: SubmitEvent) => {
      // The fields of the form, by their name
      const element = event.currentTarget as HTMLFormElement;
      const { title, description, status } = element.elements as TaskFormElements;
      if (!validate(element, [[title, (value) => (value.trim() ? "" : "Can't be empty")]])) {
        return event.preventDefault();
      }
      // A valid form is submitted: with method "dialog", that closes the dialog

      // The subtasks are optional: an empty one is left out
      const rows = listFieldInputs(element, "subtask").filter((field) => field.value.trim());
      const input = {
        title: title.value,
        description: description.value,
        subtasks: rows.map((field) => ({ id: field.dataset.id || undefined, title: field.value })),
        columnId: status.value,
      };
      if (task) boardStore.updateTask(board.id, task.id, input);
      else boardStore.addTask(board.id, input);
    };

    return form(
      { method: "dialog", novalidate: true, onsubmit, style: "display: contents" },
      header(h2(title)),
      TextField({
        label: "Title",
        name: "title",
        value: task?.title,
        placeholder: "e.g. Take coffee break",
        autofocus: true,
      }),
      TextField({
        label: "Description",
        name: "description",
        value: task?.description,
        placeholder:
          "e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little.",
        multiline: true,
      }),
      ListField({
        label: "Subtasks",
        name: "subtask",
        addLabel: "Add New Subtask",
        itemLabel: "Subtask",
        items: task ? task.subtasks.map(({ id, title }) => ({ id, value: title })) : [{ value: "" }, { value: "" }],
        placeholders: ["e.g. Make coffee", "e.g. Drink coffee & smile"],
      }),
      div({ class: "field" }, label({ for: "task-status" }, "Status"), Status()),
      footer(button({ type: "submit", class: "btn btn-primary btn-block" }, task ? "Save Changes" : "Create Task")),
    );
  };

  function TaskFormDialog() {
    return Dialog(
      { id: "task-form", "aria-label": () => (content.val?.task ? "Edit Task" : "Add New Task") },
      // Rendered when content changes only: bind, with its dependency given, doesn't
      // track the states read while rendering, like the boards behind a task
      bau.bind({
        deps: [content],
        render: () => (value: TaskFormInput) => (value ? Form(value) : div()),
      }),
    );
  }

  // The dialog, and its control: open(input) shows it with the task, or a new one;
  // a valid form closes it, with method "dialog"
  const openWith = (input: TaskFormInput) => {
    content.val = input;
    open();
  };
  return { TaskFormDialog, open: openWith, close };
}
