import button from "@grucloud/bau-ui/button/button";
import { assign, get, pipe } from "riocuru";

const createButton = (options) => (context) => button(context, options).Button;

const createLine = ({
  bau: {
    tags: { span },
  },
}) => ({
  Line: (command) => span(span({ class: "prompt" }, "$ "), command, "\n"),
});

export default pipe(
  assign({
    ButtonPrimary: createButton({
      color: "primary",
      variant: "solid",
      size: "lg",
    }),
    ButtonSecondary: createButton({
      color: "neutral",
      variant: "outline",
      size: "lg",
    }),
    className: ({ css }) => css`
      /* The primary color, lighter on a dark background */
      --accent: var(--color-primary);
      html[data-theme="dark"] & {
        --accent: hsl(230, 80%, 75%);
      }
      position: relative;
      overflow: hidden;
      padding: 6rem 1.5rem 4rem;
      text-align: center;
      /* A soft halo of the primary color behind the title */
      background: radial-gradient(
        ellipse 60% 50% at 50% 0%,
        color-mix(in srgb, var(--accent) 18%, transparent),
        transparent
      );
      & .inner {
        max-width: 52rem;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
      }
      & .eyebrow {
        font-size: 0.875rem;
        font-weight: var(--font-weight-semibold);
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent);
        padding: 0.25rem 0.75rem;
        border-radius: 999px;
        background-color: color-mix(in srgb, var(--accent) 12%, transparent);
      }
      & h1 {
        margin: 0;
        font-size: clamp(3rem, 9vw, 5.5rem);
        line-height: 1;
        letter-spacing: -0.04em;
        font-weight: 800;
      }
      & h1 .accent {
        color: var(--accent);
      }
      & .lead {
        margin: 0;
        max-width: 36rem;
        font-size: clamp(1.125rem, 2.5vw, 1.375rem);
        line-height: 1.5;
        color: var(--font-color-secondary);
      }
      & .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
        & > * {
          min-width: 11rem;
          justify-content: center;
        }
      }
      & .terminal {
        width: 100%;
        max-width: 40rem;
        margin-top: 1.5rem;
        text-align: left;
        border-radius: 0.75rem;
        background-color: hsl(230, 25%, 12%);
        color: hsl(230, 20%, 90%);
        box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.45);
        overflow: hidden;
      }
      & .terminal .bar {
        display: flex;
        gap: 0.4rem;
        padding: 0.75rem 1rem;
        background-color: hsl(230, 22%, 17%);
      }
      & .terminal .bar span {
        width: 0.7rem;
        height: 0.7rem;
        border-radius: 50%;
        background-color: hsl(230, 15%, 32%);
      }
      & .terminal pre {
        margin: 0;
        padding: 1rem 1.25rem 1.25rem;
        overflow-x: auto;
        font-family: var(--font-family-monospace);
        font-size: 0.875rem;
        line-height: 1.8;
        background: none;
      }
      & .terminal .prompt {
        color: hsl(150, 55%, 60%);
        user-select: none;
      }
      & .terminal .comment {
        color: hsl(230, 12%, 55%);
      }
    `,
    Line: pipe(createLine, get("Line")),
  }),
  ({
    bau: {
      tags: { section, div, h1, p, span, pre, code },
    },
    config,
    className,
    ButtonPrimary,
    ButtonSecondary,
    Line,
  }) => ({
    Hero: ({ name, tagLine }) =>
      section(
        { class: className },
        div(
          { class: "inner" },
          span({ class: "eyebrow" }, "Static site generator"),
          h1(name.slice(0, 3), span({ class: "accent" }, name.slice(3))),
          p({ class: "lead" }, tagLine),
          div(
            { class: "actions" },
            ButtonPrimary({ href: `${config.base}docs/` }, "Get started"),
            ButtonSecondary(
              { href: "https://github.com/grucloud/bau", target: "_blank" },
              "View on GitHub"
            )
          ),
          div(
            { class: "terminal", "aria-label": "Getting started commands" },
            div(
              { class: "bar", "aria-hidden": "true" },
              span(),
              span(),
              span()
            ),
            pre(
              code(
                span({ class: "comment" }, "# Grab the template\n"),
                Line(
                  "npx degit github:grucloud/bau/bausaurus/example/bausaurus-template \\\n    my-site-doc"
                ),
                Line("cd my-site-doc && npm install"),
                span({ class: "comment" }, "# Write markdown in docs/, then\n"),
                Line("npm run dev")
              )
            )
          )
        )
      ),
  })
);
