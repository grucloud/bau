import tableContainer from "../tableContainer/tableContainer.js";
import chip from "../chip/chip.js";
import button from "../button/button.js";

// The ids of the forms of the filters, one per table
let forms = 0;

// A table driven by its schema: a header per field, and each value shown
// according to the type of its field: a string, a number, a date or an enum.
// A field with a filter, a component of dataFilter, shows it under its
// header; the caption holds the form clearing them.
export default function (context, options = {}) {
  const { bau, css } = context;
  const { table, caption, thead, tbody, tr, th, td, time, div, span, form } =
    bau.tags;
  const TableContainer = tableContainer(context);
  const Chip = chip(context, { size: "sm", variant: "soft" });
  const Button = button(context, {
    size: "sm",
    variant: "outline",
    color: "neutral",
  });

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
    & caption {
      text-align: left;
      font-weight: var(--font-weight-semibold);
      padding: var(--table-cell-padding);
    }
    /* A caption stays a caption: its content in a flex box */
    & caption > div {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    & .filters td {
      padding-top: 0;
      vertical-align: top;
    }
    & th {
      text-align: left;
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

  // The content of a cell, by the type of its field
  const Value = (field, value) => {
    switch (field.type) {
      case "number":
        return numberFormat.format(value);
      case "date":
        return time({ datetime: value }, dateFormat.format(new Date(value)));
      case "enum": {
        const known = field.values.find((option) => option.value == value);
        return known?.color
          ? Chip({ color: known.color }, known.label)
          : known?.label ?? value;
      }
      default:
        return value;
    }
  };

  // The form of the filters: in the caption, its inputs in the header
  const Filters = ({ id, filter }) =>
    form(
      {
        id,
        "aria-label": "Filters",
        onsubmit: (event) => event.preventDefault(),
        // The inputs are emptied by the browser, the filter here
        onreset: () => (filter.val = {}),
      },
      Button({ type: "reset" }, "Clear")
    );

  return function DataTable({ label, schema, rows, filter, ...props }) {
    const filtered = schema.some((field) => field.filter);
    const id = `data-table-filters-${++forms}`;
    return TableContainer(
      {
        ...props,
        class: ["data-table", className, options.class, props.class],
      },
      table(
        caption(div(span(label), filtered ? Filters({ id, filter }) : [])),
        thead(
          tr(
            schema.map((field) =>
              th(
                { scope: "col", class: field.type, "data-name": field.name },
                field.label
              )
            )
          ),
          filtered
            ? tr(
                { class: "filters" },
                schema.map((field) =>
                  td(
                    { class: field.type },
                    field.filter
                      ? field.filter({ field, filter, form: id })
                      : []
                  )
                )
              )
            : []
        ),
        // A filter replaces the rows: the body follows
        () =>
          tbody(
            rows.val.length
              ? rows.val.map((row) =>
                  tr(
                    { "data-id": row.id },
                    schema.map((field) =>
                      td({ class: field.type }, Value(field, row[field.name]))
                    )
                  )
                )
              : tr(td({ colspan: schema.length, class: "empty" }, "No rows"))
          )
      )
    );
  };
}
