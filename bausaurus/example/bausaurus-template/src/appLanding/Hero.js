import button from "@grucloud/bau-ui/button/button";
import { assign, get, pipe } from "riocuru";

export default pipe(
  assign({
    Button: pipe(button, get("Button")),
    className: ({ css }) => css`
      box-shadow: var(--shadow-s);
      margin: 1rem;
      padding: 1rem;
      & h1 {
        font-size: 56px;
        color: var(--color-primary);
      }
      & h2 {
        font-size: 48px;
      }
      & p {
        font-size: 24px;
        color: var(--color-emphasis-900);
      }
    `,
  }),
  ({
    bau: {
      tags: { div, h1, h2, p },
    },
    className,
    Button,
  }) => ({
    Hero: ({ name, text, tagLine }) =>
      div(
        {
          class: className,
        },
        h1(name),
        h2(text),
        p(tagLine),
        Button(
          { href: "/docs/", color: "primary", variant: "solid" },
          "Visit Documentation"
        )
      ),
  })
);
