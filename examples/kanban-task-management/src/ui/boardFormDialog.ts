// The dialog to add a board, or to edit one: its name and its columns.

import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";
import { sameName, type Board } from "../stores/boardStore";
import dialog from "./dialog";
import { validate } from "./fieldError";
import listField, { listFieldInputs } from "./listField";
import textField from "./textField";

// board: the board to edit, else a new board. addColumn: add an empty column
// and focus it, for the "+ New Column" buttons.
export type BoardFormInput = { board?: Board; addColumn?: boolean };

type BoardFormElements = HTMLFormControlsCollection & { boardName: HTMLInputElement };

export default function boardFormDialog(context: AppContext) {
  const { bau, stores, router } = context;
  const { form, h2, button, div, header, footer } = bau.tags;
  const { board: boardStore } = stores;
  const Dialog = dialog(context);
  const TextField = textField(context);
  const ListField = listField(context);

  // The form, made again each time the dialog opens
  const Form = ({ board, addColumn = false }: BoardFormInput) => {
    const title = board ? "Edit Board" : "Add New Board";
    const onsubmit = (event: SubmitEvent) => {
      // The fields of the form, by their name
      const element = event.currentTarget as HTMLFormElement;
      const { boardName: name } = element.elements as BoardFormElements;
      const rows = listFieldInputs(element, "column");
      const valid = validate(element, [
        [
          name,
          (value) => (!value.trim() ? "Can't be empty" : boardStore.nameUsed(value, board?.id) ? "Already used" : ""),
        ],
        ...rows.map((field, index): [HTMLInputElement, (value: string) => string] => [
          field,
          (value) =>
            !value.trim()
              ? "Can't be empty"
              : rows.slice(0, index).some((other) => sameName(other.value, value))
                ? "Already used"
                : "",
        ]),
      ]);
      if (!valid) return event.preventDefault();
      // A valid form is submitted: with method "dialog", that closes the dialog
      const input = {
        name: name.value,
        columns: rows.map((field) => ({ id: field.dataset.id || undefined, name: field.value })),
      };
      if (board) {
        boardStore.updateBoard(board.id, input);
      } else {
        router.navigate(`/board/${boardStore.addBoard(input)}`);
      }
    };

    return form(
      { method: "dialog", novalidate: true, onsubmit, style: "display: contents" },
      header(h2(title)),
      TextField({
        label: "Board Name",
        name: "boardName",
        value: board?.name,
        placeholder: "e.g. Web Design",
        autofocus: !addColumn,
      }),
      ListField({
        label: "Board Columns",
        name: "column",
        addLabel: "Add New Column",
        itemLabel: "Column",
        items: board
          ? [
              ...board.columns.map(({ id, name }) => ({ id, value: name })),
              // The new column has the focus
              ...(addColumn ? [{ value: "", autofocus: true }] : []),
            ]
          : [{ value: "Todo" }, { value: "Doing" }],
        placeholders: ["e.g. Todo", "e.g. Doing", "e.g. Done"],
      }),
      footer(
        button({ type: "submit", class: "btn btn-primary btn-block" }, board ? "Save Changes" : "Create New Board"),
      ),
    );
  };

  // content: the state of what the dialog shows. The dialog is opened with
  // showModal(), closed with close(): no state for that.
  return function BoardFormDialog({ content }: { content: State<BoardFormInput | undefined> }) {
    return Dialog(
      { id: "board-form", "aria-label": () => (content.val?.board ? "Edit Board" : "Add New Board") },
      // Rendered when content changes only: bind, with its dependency given, doesn't
      // track the states read while rendering, like the boards behind a task
      bau.bind({
        deps: [content],
        render: () => (value: BoardFormInput) => (value ? Form(value) : div()),
      }),
    );
  };
}
