import chip from "../chip/chip.js";
import virtualList from "../virtualList/virtualList.js";

// A table driven by its schema: a header per field, and each value shown
// according to the type of its field: a string, a number, a date or an enum.
// A field with a filter, a component of dataFilter, shows it next to its
// name. renderCell and renderHeader, in a field, show a cell or a header in
// place of its value or its label. With order, the columns are moved by
// dragging a header onto another, or with Alt and an arrow; order keeps their
// names, in localStorage or on a server. With widths, a header is resized by
// dragging its right edge, or with Shift and an arrow; widths keeps them, in
// pixels. With sort, a click on a name sorts the rows by its column.
// sort keeps the name of the column, "amount", or "-amount" descending; the
// rows are sorted with sortRows. The rows in view only are rendered, in the
// scroll of a virtual list, each measured: hundreds of thousands of rows.

// "amount": ascending; "-amount": descending
const parseSort = (sort) =>
  sort?.startsWith("-")
    ? { name: sort.slice(1), descending: true }
    : { name: sort ?? "", descending: false };

// Texts in the order of the language, "INV-2" before "INV-10"
const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

// Two values of a field, by its type: numbers, ISO dates, texts, the values
// of an enum in the order of the schema
const compare = (field, a, b) => {
  switch (field.type) {
    case "number":
      return a - b;
    case "date":
      return a < b ? -1 : a > b ? 1 : 0;
    case "enum": {
      const rank = (value) => {
        const index = field.values.findIndex((option) => option.value == value);
        return index < 0 ? field.values.length : index;
      };
      return rank(a) - rank(b);
    }
    default:
      return collator.compare(String(a), String(b));
  }
};

// The rows sorted by the column of sort, "amount" or "-amount", in a new
// array; the rows as they are without sort, or with a name not in the
// schema. No value: last, whatever the direction.
export const sortRows = ({ schema, rows, sort }) => {
  const { name, descending } = parseSort(sort);
  const field = schema.find((field) => field.name == name);
  if (!field) return rows;
  const sign = descending ? -1 : 1;
  return [...rows].sort((rowA, rowB) => {
    const a = rowA[name];
    const b = rowB[name];
    return a == null || b == null
      ? (a == null) - (b == null)
      : sign * compare(field, a, b);
  });
};

export default function (context, options = {}) {
  const { bau, css } = context;
  const { table, caption, thead, tr, th, td, time, div, span, button } =
    bau.tags;
  const { svg, path } = bau.tagsNS("http://www.w3.org/2000/svg");
  const Chip = chip(context, { size: "sm", variant: "soft" });

  const numberFormat = new Intl.NumberFormat(options.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  // A date without a time, "2026-12-15": the day itself, wherever the user is
  const dateFormat = new Intl.DateTimeFormat(options.locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  const className = css`
    --data-table-cell-padding: 0.75rem;
    --data-table-border: 1px solid var(--color-emphasis-300);
    border-collapse: collapse;
    & th,
    & td {
      padding: var(--data-table-cell-padding);
    }
    & thead,
    & tbody tr {
      border-bottom: var(--data-table-border);
    }
    & th {
      color: var(--font-color-secondary);
      font-weight: var(--font-weight-semibold);
      white-space: nowrap;
      /* The names on a line, whether a badge is below them or not */
      vertical-align: top;
    }
    & td {
      font-size: 0.875rem;
    }
    & caption {
      text-align: left;
      font-weight: var(--font-weight-semibold);
      padding: var(--data-table-cell-padding);
    }
    /* The name of a column, and its filter */
    & th > div {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
    }
    /* A number to the right; its name wider than its column cut at its end,
       like the others, not at its start */
    & th.number > div {
      justify-content: safe flex-end;
    }
    & th .name[draggable] {
      cursor: grab;
    }
    /* The name of a sortable column: a button */
    & th .sort {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    /* Its arrow: shown sorted, faint on the hover of its header, down
       descending */
    & th .sort svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      opacity: 0;
      transition: opacity 0.2s, transform 0.2s;
    }
    & th:hover .sort svg,
    & th .sort:focus-visible svg {
      opacity: 0.4;
    }
    & th[aria-sort] .sort svg {
      opacity: 1;
    }
    /* A touch screen, without hover: the arrows shown */
    @media (hover: none) {
      & th .sort svg {
        opacity: 0.4;
      }
    }
    & th[aria-sort="descending"] .sort svg {
      transform: rotate(180deg);
    }
    /* The column a header is dragged over: where it goes */
    & th[data-over="true"] {
      box-shadow: inset 0 -2px var(--color-primary);
    }
    & th {
      position: relative;
      text-align: left;
    }
    /* The right edge of a header: dragged to resize its column */
    & .resizer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 0.5rem;
      cursor: col-resize;
      touch-action: none;
    }
    & .resizer:is(:hover, [data-resizing="true"]) {
      box-shadow: inset -2px 0 var(--color-primary);
    }
    /* The rows placed in the scroll of a virtual list: the columns on a
       grid shared by the header and the rows */
    display: block;
    min-width: min-content;
    & > :is(caption, thead, tbody) {
      display: block;
    }
    &.data-table tr {
      display: grid;
      grid-template-columns: var(--data-table-columns);
    }
    & :is(th, td) {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    /* A width given, its padding in it: as wide as its column */
    & th {
      overflow: hidden;
      box-sizing: border-box;
    }
    /* The names on a line, whether a badge is below them or not */
    & thead tr {
      align-items: start;
    }
    /* The header stays at the top of the scroll */
    & thead {
      position: sticky;
      top: 0;
      z-index: 1;
      background-color: var(--background-color);
    }
    & .empty {
      text-align: center;
      color: var(--font-color-secondary);
    }
    & .number {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
  `;

  // A value as shown, by the type of its field: a number formatted, a date
  // in the language of the browser, the label of an enum
  const text = (field, value) => {
    switch (field.type) {
      case "number":
        return numberFormat.format(value);
      case "date": {
        const date = new Date(value);
        return Number.isNaN(date.getTime())
          ? String(value)
          : dateFormat.format(date);
      }
      case "enum":
        return (
          field.values.find((option) => option.value == value)?.label ?? value
        );
      default:
        return String(value);
    }
  };

  // The content of a cell, by the type of its field: its text, a date kept
  // for machines, an enum with a color in a chip
  const Value = ({ field, value, shown }) => {
    switch (field.type) {
      case "date":
        return time({ datetime: value }, shown);
      case "enum": {
        const color = field.values.find(
          (option) => option.value == value
        )?.color;
        return color ? Chip({ color }, shown) : shown;
      }
      default:
        return shown;
    }
  };

  // A cell: its content, and its value as shown in its title, read when the
  // column is too narrow for it. No value, an action: no title.
  const Cell = ({ field, row }) => {
    const value = row[field.name];
    const shown = value == null ? "" : text(field, value);
    return td(
      // On a grid: a cell for the screen readers still
      { class: field.type, role: "cell", ...(shown ? { title: shown } : {}) },
      field.renderCell?.({ value, row, field }) ??
        Value({ field, value, shown })
    );
  };

  // The fields in the order of the columns: the names given first, the
  // others after them, in the order of the schema
  const ordered = (schema, names) => [
    ...names
      .map((name) => schema.find((field) => field.name == name))
      .filter(Boolean),
    ...schema.filter((field) => !names.includes(field.name)),
  ];

  // The names, one taking the place of another
  const move = ({ names, from, to }) => {
    const next = names.filter((name) => name != from);
    next.splice(names.indexOf(to), 0, from);
    return next;
  };

  const keyMoves = { ArrowLeft: -1, ArrowRight: 1 };
  // The narrowest column, and the step of the arrows, in pixels
  const minWidth = 48;
  const widthStep = 16;

  // The widths of the headers of a row, as shown, rounded up so that no
  // content gets cut: given to all the columns once one is resized, so that
  // the others keep theirs
  const measure = (tr) =>
    Object.fromEntries(
      [...tr.children].map((th) => [
        th.dataset.name,
        Math.ceil(th.getBoundingClientRect().width),
      ])
    );

  // The scroll of the table: as high as the table, the page's at most
  const scrollClassName = css`
    &.data-table-scroll {
      height: auto;
      max-height: var(--data-table-height, 70vh);
    }
    & > .empty {
      padding: var(--data-table-cell-padding, 0.75rem);
      text-align: center;
      color: var(--font-color-secondary);
    }
  `;

  const SortIcon = () =>
    svg(
      { viewBox: "0 0 24 24", "aria-hidden": "true" },
      path({ d: "M12 19V5M5 12l7-7 7 7" })
    );

  return function DataTable({
    label,
    schema,
    rows,
    filter,
    order,
    widths,
    sort,
    ...props
  }) {
    const fields = () => ordered(schema, order?.values() ?? []);
    // Sorted by a click on its name; an action may not be
    const sortable = (field) => sort && field.sortable != false;
    // The direction of a column, its aria-sort: none when not sorted by it
    const directionOf = (name) => {
      const value = sort.values();
      return value == name
        ? "ascending"
        : value == `-${name}`
        ? "descending"
        : null;
    };
    // A click: ascending, descending, then not sorted
    const nextSort = (name) => {
      const direction = directionOf(name);
      return direction == "ascending"
        ? `-${name}`
        : direction == "descending"
        ? undefined
        : name;
    };
    const moveTo = ({ from, to }) => {
      const names = fields().map((field) => field.name);
      names.includes(from) &&
        from != to &&
        order.set(move({ names, from, to }));
    };
    // The column a header is dragged over
    const over = bau.state("");
    // The column moved with the keyboard: focused again once rendered
    let moved;
    // The widths while a column is being resized: kept by widths once done
    const resizing = bau.state();
    const widthsOf = () => resizing.val?.widths ?? widths.values();
    const resized = () => schema.every((field) => widthsOf()[field.name]);
    const resize = ({ widths, name, width }) => ({
      ...widths,
      [name]: Math.max(minWidth, Math.round(width)),
    });

    // The right edge of a header, dragged to resize its column
    const Resizer = (field) =>
      span({
        class: "resizer",
        "aria-hidden": "true",
        "data-resizing": () => resizing.val?.name == field.name,
        onpointerdown: (event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          const start = measure(event.currentTarget.closest("tr"));
          resizing.val = {
            name: field.name,
            x: event.clientX,
            start,
            widths: start,
          };
        },
        onpointermove: (event) => {
          const { name, x, start } = resizing.val ?? {};
          name == field.name &&
            (resizing.val = {
              ...resizing.val,
              widths: resize({
                widths: start,
                name,
                width: start[name] + event.clientX - x,
              }),
            });
        },
        onpointerup: () => {
          resizing.val && widths.set(resizing.val.widths);
          resizing.val = undefined;
        },
        onpointercancel: () => {
          resizing.val = undefined;
        },
      });

    // The keys of a focused header: Alt and an arrow move its column, Shift
    // and an arrow resize it
    const onkeydown = (field) => (event) => {
      const step = keyMoves[event.key];
      if (!step || event.target != event.currentTarget) return;
      if (order && event.altKey) {
        const names = fields().map(({ name }) => name);
        const to = names[names.indexOf(field.name) + step];
        if (to) {
          event.preventDefault();
          moved = field.name;
          moveTo({ from: field.name, to });
        }
      } else if (widths && event.shiftKey) {
        event.preventDefault();
        // The widths kept, or as shown: a key pressed again before a render
        // starts from the last one
        const current = resized()
          ? widthsOf()
          : measure(event.currentTarget.parentElement);
        widths.set(
          resize({
            widths: current,
            name: field.name,
            width: current[field.name] + step * widthStep,
          })
        );
      }
    };

    // A header: its name, dragged onto another header to move the column,
    // its filter, and its right edge, dragged to resize it. Focused, its
    // keys move or resize it.
    const Header = (field) =>
      th(
        {
          scope: "col",
          class: field.type,
          "data-name": field.name,
          // On a grid: a header for the screen readers still
          role: "columnheader",
          ...(sortable(field) && {
            "aria-sort": () => directionOf(field.name),
          }),
          ...((order || widths) && {
            tabindex: "0",
            "aria-keyshortcuts": [
              order ? "Alt+ArrowLeft Alt+ArrowRight" : "",
              widths ? "Shift+ArrowLeft Shift+ArrowRight" : "",
            ]
              .join(" ")
              .trim(),
            onkeydown: onkeydown(field),
          }),
          ...(widths && {
            style: () =>
              resized() ? `width: ${widthsOf()[field.name]}px` : "",
          }),
          ...(order && {
            "data-over": () => over.val == field.name,
            ondragover: (event) => {
              event.preventDefault();
              over.val = field.name;
            },
            ondragleave: (event) => {
              if (
                over.val == field.name &&
                !event.currentTarget.contains(event.relatedTarget)
              )
                over.val = "";
            },
            ondrop: (event) => {
              event.preventDefault();
              over.val = "";
              moveTo({
                from: event.dataTransfer.getData("text/plain"),
                to: field.name,
              });
            },
            bauMounted: ({ element }) => {
              if (moved == field.name) {
                moved = undefined;
                element.focus();
              }
            },
          }),
        },
        div(
          span(
            {
              class: "name",
              // The name only: the inputs of the filter stay selectable
              ...(order && {
                draggable: "true",
                ondragstart: (event) =>
                  event.dataTransfer.setData("text/plain", field.name),
                ondragend: () => (over.val = ""),
              }),
            },
            sortable(field)
              ? button(
                  {
                    type: "button",
                    class: "sort",
                    onclick: () => sort.set(nextSort(field.name)),
                  },
                  field.renderHeader?.({ field }) ?? field.label,
                  SortIcon()
                )
              : field.renderHeader?.({ field }) ?? field.label
          ),
          // The filter of the field: its button, its badge
          field.filter?.({ field, filter }) ?? []
        ),
        widths ? Resizer(field) : []
      );

    // The widths of the columns on the grid: kept once resized, shared
    // otherwise
    const columns = () =>
      fields()
        .map((field) =>
          widths && resized()
            ? `${widthsOf()[field.name]}px`
            : "minmax(6rem, 1fr)"
        )
        .join(" ");

    // The rows in view only, in the scroll of a virtual list, the table
    // around them. A row: a cell per column, following the order.
    const { VirtualList } = virtualList(context);
    return VirtualList({
      class: ["data-table-scroll", scrollClassName],
      variant: "plain",
      items: rows,
      // Measured once shown
      estimatedItemHeight: 48,
      listTag: "tbody",
      itemTag: "tr",
      // Scrolled by the keyboard once focused
      role: "region",
      "aria-label": label,
      rowAttributes: (index, count, row) => ({
        role: "row",
        "aria-rowindex": index + 2,
        "data-id": row.id,
      }),
      // The cells of the tr of the list, each following the order
      Item: (row) =>
        schema.map((_, index) => () => Cell({ field: fields()[index], row })),
      wrap: (body) => [
        table(
          {
            ...props,
            class: ["data-table", className, options.class, props.class],
            style: () =>
              [
                `--data-table-columns: ${columns()}`,
                // Resized: as wide as its columns
                widths && resized()
                  ? `width: ${schema.reduce(
                      (total, field) => total + widthsOf()[field.name],
                      0
                    )}px`
                  : "",
              ].join(";"),
            role: "table",
            // The rows not rendered counted too, with the header
            "aria-rowcount": () => rows.val.length + 1,
          },
          caption(label),
          // The order changes: the header follows
          () =>
            thead(
              { role: "rowgroup" },
              tr({ role: "row", "aria-rowindex": 1 }, fields().map(Header))
            ),
          body
        ),
        () => (rows.val.length ? span() : div({ class: "empty" }, "No rows")),
      ],
    });
  };
}
