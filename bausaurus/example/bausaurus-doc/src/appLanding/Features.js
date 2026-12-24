import { assign, get, pipe } from "riocuru";

// Icons: 24x24, drawn with the current color
const iconPaths = {
  markdown: ["M4 5h16v14H4z", "M7 15V9l2.5 3L12 9v6", "M15 9v6m-2-2 2 2 2-2"],
  navigation: ["M4 6h7", "M8 12h8", "M8 18h8", "M4 6v12h4", "M4 12h4"],
  customize: [
    "M4 7h10",
    "M18 7h2",
    "M4 17h4",
    "M12 17h8",
    "M16 5v4",
    "M10 15v4",
  ],
  landing: ["M3 5h18v14H3z", "M3 9h18", "M7 13h6", "M7 16h4"],
  dev: ["M13 3 5 14h6l-1 7 8-11h-6z"],
  bau: ["M12 3 20 7.5v9L12 21l-8-4.5v-9z", "M4 7.5 12 12l8-4.5", "M12 12v9"],
};

// The tags are not the result of a stage: they have a function for any name,
// "then" included, and would be taken for a promise.
const createIconFrom = ({ svg, path }) => ({
  Icon: (name) =>
    svg(
      {
        width: 22,
        height: 22,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.8,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      iconPaths[name].map((d) => path({ d }))
    ),
});

const createIcon = ({ bau }) =>
  createIconFrom(bau.tagsNS("http://www.w3.org/2000/svg"));

const createFeature = ({
  bau: {
    tags: { div, h3, p },
  },
  Icon,
}) => ({
  Feature: ({ icon, title, Content }) =>
    div(
      { class: "feature" },
      div({ class: "icon" }, Icon(icon)),
      h3(title),
      p(Content())
    ),
});

export default pipe(
  assign({
    className: ({ css }) => css`
      --accent: var(--color-primary);
      html[data-theme="dark"] & {
        --accent: hsl(230, 80%, 75%);
      }
      max-width: 68rem;
      margin: 0 auto;
      padding: 3rem 1.5rem 5rem;
      & > h2 {
        margin: 0 0 2rem;
        text-align: center;
        font-size: clamp(1.5rem, 4vw, 2rem);
        letter-spacing: -0.02em;
      }
      & .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        @media (max-width: 960px) {
          grid-template-columns: repeat(2, 1fr);
        }
        @media (max-width: 600px) {
          grid-template-columns: 1fr;
        }
        gap: 1rem;
      }
      & .feature {
        padding: 1.5rem;
        border: 1px solid var(--color-emphasis-200);
        border-radius: 0.75rem;
        background-color: var(--background-color);
        transition: border-color var(--transition-fast),
          transform var(--transition-fast);
      }
      & .feature:hover {
        border-color: color-mix(in srgb, var(--accent) 50%, transparent);
        transform: translateY(-2px);
      }
      & .icon {
        display: grid;
        place-items: center;
        width: 2.5rem;
        height: 2.5rem;
        margin-bottom: 1rem;
        border-radius: 0.5rem;
        color: var(--accent);
        background-color: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      & h3 {
        margin: 0 0 0.5rem;
        font-size: 1.0625rem;
      }
      & p {
        margin: 0;
        color: var(--font-color-secondary);
        line-height: 1.6;
      }
      & p a {
        color: var(--accent);
      }
      & p code {
        font-family: var(--font-family-monospace);
        font-size: 0.875em;
        padding: 0.1rem 0.35rem;
        border-radius: 0.25rem;
        white-space: nowrap;
        background-color: var(--color-emphasis-100);
      }
    `,
    Icon: pipe(createIcon, get("Icon")),
  }),
  assign({ Feature: pipe(createFeature, get("Feature")) }),
  ({
    bau: {
      tags: { section, div, h2 },
    },
    className,
    Feature,
  }) => ({
    Features: ({ title, featuresContent }) =>
      section(
        { class: className },
        h2(title),
        div({ class: "grid" }, featuresContent.map(Feature))
      ),
  })
);
