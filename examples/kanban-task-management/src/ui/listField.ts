// A list of text fields, with remove buttons and an add button: the columns
// of a board, the subtasks of a task. The inputs have the name of the list,
// and the id of their item in data-id; a new item has none. The form reads
// them, in order, from its elements: form.elements.
//
// A state holds the rows, rendered again when one is added or removed. The
// inputs keep what the user typed: it is read from them before.

import type { AppContext } from "../context";
import fieldError from "./fieldError";
import Icon from "./icons";

let lastId = 0;

// focus: the row that gets the focus once rendered
export type ListItem = { id?: string; value: string; autofocus?: boolean; focus?: boolean };

// The inputs of a list field in a form, in order. form.elements gives the
// element of a name when there is one, a RadioNodeList when there are
// several, null when there is none.
export const listFieldInputs = (form: HTMLFormElement, name: string): HTMLInputElement[] => {
  const named = form.elements.namedItem(name);
  if (!named) return [];
  return named instanceof RadioNodeList ? ([...named] as HTMLInputElement[]) : [named as HTMLInputElement];
};

export default function listField(context: AppContext) {
  const { bau, css } = context;
  const { div, input, button, ul, li, p } = bau.tags;
  const InputWithError = fieldError(context);

  const className = css`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    & li {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }
    & .icon-button {
      flex-shrink: 0;
      &:hover {
        color: var(--danger);
        background: none;
      }
    }
  `;

  return function ListField({
    label: text,
    name,
    addLabel,
    itemLabel,
    items,
    placeholders,
  }: {
    label: string;
    name: string;
    addLabel: string;
    // The accessible name of a row: "Column 2"
    itemLabel: string;
    items: ListItem[];
    placeholders: string[];
  }) {
    const listId = `list-field-${++lastId}`;
    const rows = bau.state<ListItem[]>(items);
    let rowCount = 0;

    // The add button gets the focus once rendered, when the last row is removed
    let focusAddButton = false;

    // The rows as they are now, with what the user typed: read from the
    // form of the button clicked
    const current = (event: Event): ListItem[] =>
      listFieldInputs((event.currentTarget as HTMLButtonElement).form!, name).map((field) => ({
        id: field.dataset.id || undefined,
        value: field.value,
      }));

    const add = (event: Event) => {
      focusAddButton = false;
      rows.val = [...current(event), { value: "", focus: true }];
    };

    // The focus goes to the next row, else the previous one, else the add button
    const remove = (event: Event, index: number) => {
      const next = current(event).filter((_, i) => i != index);
      const focused = next[Math.min(index, next.length - 1)];
      if (focused) focused.focus = true;
      focusAddButton = !focused;
      rows.val = next;
    };

    const Row = ({ id, value, autofocus = false, focus = false }: ListItem, index: number) =>
      li(
        InputWithError({
          id: `${listId}-${++rowCount}`,
          control: (props) =>
            input({
              ...props,
              name,
              "data-id": id ?? "",
              "aria-label": `${itemLabel} ${index + 1}`,
              class: "input",
              type: "text",
              value,
              placeholder: placeholders[index % placeholders.length],
              autofocus,
              bauMounted: focus ? ({ element }: { element: HTMLElement }) => element.focus() : undefined,
            }),
        }),
        button(
          {
            type: "button",
            class: "icon-button",
            "aria-label": `Remove ${itemLabel.toLowerCase()} ${index + 1}`,
            onclick: (event: MouseEvent) => remove(event, index),
          },
          Icon("cross", 16),
        ),
      );

    return div({ class: "field" }, p({ class: "field-label", id: listId }, text), () =>
      div(
        { style: "display: contents" },
        ul({ class: className, role: "list", "aria-labelledby": listId }, rows.val.map(Row)),
        button(
          {
            type: "button",
            class: "btn btn-secondary btn-block",
            onclick: add,
            bauMounted: ({ element }: { element: HTMLElement }) => focusAddButton && element.focus(),
          },
          Icon("plus", 12),
          addLabel,
        ),
      ),
    );
  };
}
