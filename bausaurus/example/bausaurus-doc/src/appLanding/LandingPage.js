import hero from "./Hero";
import features from "./Features";

export default function (context) {
  const { bau, css } = context;
  const { main, span, a, code } = bau.tags;
  const { Hero } = hero(context);
  const { Features } = features(context);

  const className = css`
    grid-area: main;
    min-width: 0;
  `;

  const featuresContent = [
    {
      icon: "markdown",
      title: "Markdown in, HTML out",
      Content: () =>
        "Write your pages in Markdown. Each one is generated as a static HTML page at build time.",
    },
    {
      icon: "navigation",
      title: "Navigation built in",
      Content: () =>
        "A navigation tree, breadcrumbs, a table of contents and previous / next links around every page.",
    },
    {
      icon: "customize",
      title: "Customize everything",
      Content: () =>
        "The header, the footer, the navigation tree and the styles are your own components.",
    },
    {
      icon: "landing",
      title: "A landing page",
      Content: () =>
        "A client side rendered app for the home page of your site, like this one.",
    },
    {
      icon: "dev",
      title: "Instant feedback",
      Content: () =>
        span(
          code("npm run dev"),
          " refreshes the page on every change, ",
          code("npm run build"),
          " writes the site."
        ),
    },
    {
      icon: "bau",
      title: "Built with Bau",
      Content: () =>
        span(
          a({ href: "https://github.com/grucloud/bau" }, "Bau"),
          ", a lean library to build web interfaces."
        ),
    },
  ];

  function LandingPage({}) {
    return main(
      { class: className },
      Hero({
        name: "Bausaurus",
        tagLine:
          "Turn a folder of Markdown files into a fast, static documentation site.",
      }),
      Features({ title: "Everything a documentation site needs", featuresContent })
    );
  }

  return { LandingPage };
}
