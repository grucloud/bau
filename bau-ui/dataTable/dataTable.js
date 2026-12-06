import chip from "../chip/chip.js";

// A table driven by its schema: a header per field, and each value shown
// according to the type of its field: a string, a number, a date or an enum.
// A field with a filter, a component of dataFilter, shows it next to its
// name. renderCell and renderHeader, in a field, show a cell or a header in
// place of its value or its label. With order, the columns are moved by
// dragging a header onto another, or with Alt and an arrow; order keeps their
// names, in localStorage or on a server. With widths, a header is resized by
// dragging its right edge, or with Shift and an arrow; widths keeps them, in
// pixels.
export default function (context, options = {}) {
  const { bau, css } = context;
  const { table, caption, thead, tbody, tr, th, td, time, div, span } =
    bau.tags;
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
    & tbody tr:not(:last-child) {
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
    & th.number > div {
      justify-content: flex-end;
    }
    & th .name[draggable] {
      cursor: grab;
    }
    /* The column a header is dragged over: where it goes */
    & th[data-over="true"] {
      box-shadow: inset 0 -2px var(--color-primary);
    }
    & th {
      position: relative;
      text-align: left;
    }
    /* Resized: the widths given, the rest cut */
    &.resized {
      table-layout: fixed;
    }
    /* The widths measured include the padding */
    &.resized th {
      box-sizing: border-box;
    }
    &.resized :is(th, td) {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
      case "date":
        return dateFormat.format(new Date(value));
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
      { class: field.type, ...(shown ? { title: shown } : {}) },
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

  return function DataTable({
    label,
    schema,
    rows,
    filter,
    order,
    widths,
    ...props
  }) {
    const fields = () => ordered(schema, order?.values() ?? []);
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
            ondragleave: () => (over.val = ""),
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
              }),
            },
            field.renderHeader?.({ field }) ?? field.label
          ),
          // The filter of the field: its button, its badge
          field.filter?.({ field, filter }) ?? []
        ),
        widths ? Resizer(field) : []
      );

    return table(
      {
        ...props,
        class: () => [
          "data-table",
          className,
          options.class,
          props.class,
          widths && resized() ? "resized" : "",
        ],
        // Resized: as wide as its columns
        ...(widths && {
          style: () =>
            resized()
              ? `width: ${schema.reduce(
                  (total, field) => total + widthsOf()[field.name],
                  0
                )}px`
              : "",
        }),
      },
      caption(label),
      // The order changes: the header and the body follow
      () => thead(tr(fields().map(Header))),
      // A filter replaces the rows: the body follows
      () =>
        tbody(
          rows.val.length
            ? rows.val.map((row) =>
                tr(
                  { "data-id": row.id },
                  fields().map((field) => Cell({ field, row }))
                )
              )
            : tr(td({ colspan: schema.length, class: "empty" }, "No rows"))
        )
    );
  };
}
