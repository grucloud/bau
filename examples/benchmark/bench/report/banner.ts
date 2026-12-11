import icon from "./icon.ts";
import type { Model } from "./model.ts";

// "Compared to <the reference>", sticky, and a button per framework to
// choose it. The name of the reference is filled in the page.
export default function banner(context) {
  const { bau } = context;
  const { div, span, button } = bau.tags;
  const { Named } = icon(context);

  function Banner({ frameworks }: Model) {
    return div(
      { class: "banner" },
      div({ class: "compared" }, "Compared to ", span({ class: "versus with-icon" })),
      div(
        { class: "picker" },
        frameworks.map((framework) =>
          button(
            {
              type: "button",
              "data-name": framework.name,
              style: `--c:${framework.color}`,
            },
            Named(framework)
          )
        )
      )
    );
  }

  return { Banner };
}
