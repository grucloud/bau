import { assign, pipe } from "riocuru";

export default pipe(
  assign({
    className: ({ css }) => css`
      grid-area: footer;
      min-height: 4rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: var(--font-color-secondary);
    `,
  }),
  ({
    bau: {
      tags: { footer, span },
    },
    className,
  }) => ({
    Footer: () =>
      footer(
        {
          class: className,
        },
        span("Released under the MIT License."),
        span(`Copyright © ${new Date().getFullYear()}`)
      ),
  })
);
