import icon from "./icon.ts";
import type { Model, Table } from "./model.ts";

// A section per table: a row per test, a cell per framework, the cells
// filled in the page
export default function measures(context) {
  const { bau } = context;
  const { div, span, h2, table, thead, tbody, tfoot, tr, th, td } = bau.tags;
  const { NamedVersion } = icon(context);

  const MeasureTable = (
    { key, worse, rows, values, footer }: Table,
    { frameworks }: Model
  ) =>
    div(
      { class: "table-wrap" },
      table(
        thead(
          tr(
            th(`${worse} than `, span({ class: "versus" })),
            frameworks.map((framework) =>
              th(
                { "data-name": framework.name, style: `--c:${framework.color}` },
                span({ class: "fw" }, NamedVersion(framework))
              )
            )
          )
        ),
        tbody(
          rows.map(({ id, label, title }) =>
            tr(
              th({ class: "bench", title }, div({ class: "label" }, label)),
              frameworks.map(({ name }) => {
                const cell = values[name]?.[id];
                return cell
                  ? td({
                      class: "cell",
                      "data-table": key,
                      "data-name": name,
                      "data-row": id,
                      title: cell.title,
                    })
                  : td({ class: "empty", "data-name": name }, "–");
              })
            )
          )
        ),
        // A child false would be rendered as a hidden span: none instead
        ...(footer
          ? [
              tfoot(
                tr(
                  th("overall · geometric mean"),
                  frameworks.map(({ name }) =>
                    td({ class: "cell", "data-table": key, "data-name": name })
                  )
                )
              ),
            ]
          : [])
      )
    );

  function Measures(model: Model) {
    return model.tables.map((t) => [
      h2(t.title),
      MeasureTable(t, model),
      // The scale of the colors, filled in the page
      ...(t.key == "cpu"
        ? [
            div(
              { class: "legend" },
              "faster, smaller ",
              span({ id: "scale" }),
              " slower, larger"
            ),
          ]
        : []),
    ]);
  }

  return { Measures };
}
