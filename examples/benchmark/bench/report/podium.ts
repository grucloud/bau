import icon from "./icon.ts";
import type { Model } from "./model.ts";

const OUTLINES: Record<string, string> = {
  cpu: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4",
  memory: "M3 7h18v10H3z M6 10h2v3H6z M11 10h2v3h-2z M16 10h2v3h-2z M6 17v2m3-2v2m3-2v2m3-2v2m3-2v2",
  startup: "M13 3h4m-2 0v3m5 2 1.5-1.5 M15 9v4l2 1 M15 6a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M3 9h3M1 13h4m-2 4h3",
  size: "M6 3h8l4 4v14H6z M14 3v5h4 M9 5h2m0 2h2M9 9h2m0 2h2m-4 2h2 M9.5 15h3v3h-3z",
};

export default function podium(context) {
  const { bau } = context;
  const { section, h2, h3, div, ol, li, span, p } = bau.tags;
  const { svg, path } = bau.tagsNS("http://www.w3.org/2000/svg");
  const { Named } = icon(context);
  const CategoryIcon = (key: string) =>
    svg(
      {
        class: "podium-category-icon",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.6,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      path({ d: OUTLINES[key] })
    );

  function Podium({ podiums }: Model) {
    return section(
      { class: "podiums", "aria-labelledby": "podium-title" },
      h2({ id: "podium-title" }, "Podium"),
      div(
        { class: "podium-grid" },
        podiums.map(({ key, title, detail, worse, places }) =>
          section(
            { class: "podium-card" },
            h3(
              CategoryIcon(key),
              title,
              detail ? span({ class: "podium-detail" }, ` ${detail}`) : null
            ),
            places.length
              ? ol(
                  { class: "podium-places", "data-count": places.length },
                  places.map(({ framework, gap, tied }, index) =>
                    li(
                      { class: "podium-place", style: `--c:${framework.color}` },
                      span({ class: "podium-rank", "aria-hidden": "true" }, index + 1),
                      span({ class: "fw" }, Named(framework)),
                      index > 0
                        ? span(
                            { class: "podium-gap" },
                            tied ? "Ex aequo" : `+${gap.toFixed(1)}% ${worse}`
                          )
                        : null
                    )
                  )
                )
              : p({ class: "podium-gap" }, "No measurements")
          )
        )
      )
    );
  }

  return { Podium };
}
