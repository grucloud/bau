import icon from "./icon.ts";
import type { Model } from "./model.ts";

// The summary: a row per framework, a column per measure, each its overall
// difference to the reference, filled in the page
export default function summary(context) {
  const { bau } = context;
  const { div, span, table, thead, tbody, tr, th, td } = bau.tags;
  const { NamedVersion } = icon(context);

  function Summary({ frameworks, measures }: Model) {
    return div(
      { class: "table-wrap" },
      table(
        { class: "summary" },
        thead(
          tr(
            th("framework"),
            measures.map(({ label }) => th({ class: "measure" }, label))
          )
        ),
        tbody(
          frameworks.map((framework) =>
            tr(
              { "data-name": framework.name, style: `--c:${framework.color}` },
              th(span({ class: "fw" }, NamedVersion(framework))),
              measures.map(({ table, row, worse, better }) =>
                td(
                  {
                    class: "metric",
                    "data-table": table,
                    "data-name": framework.name,
                    ...(row && { "data-row": row }),
                    "data-worse": worse,
                    "data-better": better,
                  },
                  div({ class: "score" })
                )
              )
            )
          )
        )
      )
    );
  }

  return { Summary };
}
