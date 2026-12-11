import banner from "./banner.ts";
import podium from "./podium.ts";
import summary from "./summary.ts";
import measures from "./measures.ts";
import type { Model } from "./model.ts";

// The page: the title, the purpose, the podium, the comparison tables,
// then how it is measured and the run.
export default function page(context) {
  const { bau } = context;
  const { main, h1, div, p, a, b, span, footer } = bau.tags;
  const { Banner } = banner(context);
  const { Podium } = podium(context);
  const { Summary } = summary(context);
  const { Measures } = measures(context);

  const Footer = ({ chips }: Model) =>
    footer(
      p(
        b("duration"),
        ": from the start of the click event to the end of the last paint, " +
          "read from a Chrome trace, as js-framework-benchmark. The page is " +
          "loaded again for each iteration; the warmup runs are not measured."
      ),
      p(
        b("%"),
        ": the median compared to the median of ",
        span({ class: "versus" }),
        ": 0% is on par, +100% twice as slow, −50% twice as fast. Hover a " +
          "cell for the median, min and max, and the time running " +
          "JavaScript; hover a test for what it does."
      ),
      p(
        b("memory"),
        ": the JS heap used after the operations, the page idle for a few " +
          "frames, then garbage collected, read from Chrome. ",
        b("start-up"),
        ": a cold load in a new browser context, the CPU slowed down 4×. " +
          "First paint: the first contentful paint, the app shown. Script " +
          "bootup: the time the page's JavaScript runs while loading, " +
          "compiling and evaluating, read from a Chrome trace. ",
        b("size"),
        ": the JavaScript of the page in the production build: its module " +
          "and the chunks it preloads. The summary shows the gzip size. ",
        b("code"),
        ": the characters of the html, js, jsx, svelte, ts and vue files of " +
          "each implementation, without comments, license headers " +
          "included, nor blank lines; the data shared by all left out."
      ),
      div(
        { class: "chips" },
        chips.map((chip) => span({ class: "chip" }, chip))
      )
    );

  function Page(model: Model) {
    return main(
      h1(model.heading),
      div(
        { class: "subtitle" },
        "Speed, memory, start-up time, size and code, on the operations of js-framework-benchmark"
      ),
      div(
        { class: "about" },
        p(
          "This benchmark measures ",
          a({ href: "https://github.com/grucloud/bau" }, "Bau.js"),
          " against the most used frameworks and against hand-optimized " +
            "vanilla JS, the fastest possible. It is inspired by ",
          a(
            { href: "https://github.com/krausest/js-framework-benchmark" },
            "js-framework-benchmark"
          ),
          "."
        )
      ),
      Podium(model),
      Banner(model),
      Summary(model),
      Measures(model),
      Footer(model)
    );
  }

  return { Page };
}
