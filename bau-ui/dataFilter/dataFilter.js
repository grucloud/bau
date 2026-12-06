import input from "../input/input.js";
import selectNative from "../selectNative/selectNative.js";

// Whether a value passes the filter of its field: a text it contains, a
// range of numbers or dates, a value of an enum. An empty filter lets all
// the values through.
const passes = ({ type }, value, wanted) => {
  if (wanted == undefined) return true;
  switch (type) {
    case "string":
      return String(value ?? "")
        .toLowerCase()
        .includes(wanted.trim().toLowerCase());
    case "number":
      // A bound undefined compares false: no bound
      return !(value < wanted.min) && !(value > wanted.max);
    case "date":
      return (
        (!wanted.from || value >= wanted.from) &&
        (!wanted.to || value <= wanted.to)
      );
    case "enum":
      return !wanted || value == wanted;
  }
};

// The rows passing the filter of every field. filter: the filter of each
// field, by name: { payee: "acme", amount: { min: 100 },
// dueDate: { from: "2026-12-01", to: "2026-12-31" }, status: "paid" }
export const filterRows = ({ schema, rows, filter }) =>
  rows.filter((row) =>
    schema.every((field) => passes(field, row[field.name], filter[field.name]))
  );

// The filters of the columns of a data table, by type, given to the fields
// of the schema: { name: "payee", type: "string", filter: filters.string }.
// The table shows them under the headers, each with { field, filter, form }:
// it writes the filter of its field in filter, a state; its inputs belong to
// form, the id of the form of the table, which clears them.
export default function (context, options = {}) {
  const { bau, css } = context;
  const { div, label, span, option } = bau.tags;
  const Input = input(context, { size: "sm" });
  const SelectNative = selectNative(context, { size: "sm" });

  const className = css`
    display: flex;
    gap: 0.25rem;
    font-weight: normal;
    & input,
    & select {
      width: 100%;
      min-width: 4rem;
      box-sizing: border-box;
    }
    & input[type="number"] {
      width: 6rem;
    }
    /* From and To aligned: their labels in a column, their inputs in another */
    &.date {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 0.25rem;
    }
    & label {
      display: contents;
      font-size: 0.75rem;
    }
  `;

  // The functions writing the filter do not read it in a render
  const set = (filter, field, value) =>
    (filter.val = { ...filter.val, [field.name]: value });
  const setBound = (filter, field, bound, value) =>
    set(filter, field, { ...filter.val[field.name], [bound]: value });

  const Filter = (field, ...children) =>
    div(
      { class: ["data-filter", field.type, className, options.class] },
      children
    );

  return {
    string: ({ field, filter, form }) =>
      Filter(
        field,
        Input({
          type: "search",
          form,
          name: field.name,
          "aria-label": `Filter ${field.label}`,
          oninput: (event) => set(filter, field, event.target.value),
        })
      ),

    number: ({ field, filter, form }) =>
      Filter(
        field,
        ["min", "max"].map((bound) =>
          Input({
            type: "number",
            form,
            name: `${field.name}-${bound}`,
            placeholder: bound == "min" ? "Min" : "Max",
            "aria-label": `${field.label} ${bound}`,
            // Empty: no bound
            oninput: ({ target: { value } }) =>
              setBound(
                filter,
                field,
                bound,
                value == "" ? undefined : Number(value)
              ),
          })
        )
      ),

    date: ({ field, filter, form }) =>
      Filter(
        field,
        [
          ["from", "From"],
          ["to", "To"],
        ].map(([bound, text]) =>
          label(
            span(text),
            Input({
              type: "date",
              form,
              name: `${field.name}-${bound}`,
              "aria-label": `${field.label} ${bound}`,
              oninput: (event) =>
                setBound(filter, field, bound, event.target.value),
            })
          )
        )
      ),

    enum: ({ field, filter, form }) =>
      Filter(
        field,
        SelectNative(
          {
            form,
            name: field.name,
            "aria-label": `Filter ${field.label}`,
            onchange: (event) => set(filter, field, event.target.value),
          },
          option({ value: "" }, "All"),
          field.values.map(({ value, label }) => option({ value }, label))
        )
      ),
  };
}
