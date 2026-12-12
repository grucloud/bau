export default function ({ tr, bau, css }) {
  const { article, dl, dt, dd, div, aside, footer, a } = bau.tags;

  const Row =
    ({ maxSize = 151 }) =>
    ({ libName, size }) =>
      div(
        {
          class: css`
            display: contents;
          `,
        },
        dt(
          {
            class: css`
              text-align: right;
              font-weight: 600;
              color: var(--color-emphasis-600);
            `,
          },
          libName
        ),
        dd(
          {
            class: css`
              display: flex;
              align-items: center;
              margin: 0;
            `,
          },
          div(
            {
              class: css`
                display: flex;
                color: var(--font-color-inverse);
                background-image: linear-gradient(
                  247deg,
                  var(--color-danger) 0%,
                  var(--color-success) ${(size / maxSize) * 100}%
                );
                justify-content: flex-end;
                width: ${(size / maxSize) * 100}%;
                font-weight: bold;
                padding: 0 0.5rem;
                border-radius: 10px;
              `,
            },
            size
          )
        )
      );

  function ChartBundleSize({ data = [] }) {
    return article(
      {
        class: css`
          box-shadow: var(--shadow-m);
          border: 1px solid var(--color-emphasis-200);
          border-radius: 0.5rem;
          padding: 1rem;
        `,
      },
      aside(
        {
          class: css`
            text-align: center;
            font-size: clamp(1.125rem, 4vw, 1.5rem);
            font-weight: 500;
          `,
        },
        "Bundle Size Comparison in kB"
      ),
      dl(
        {
          class: css`
            display: grid;
            grid-template-columns: minmax(6rem, max-content) 1fr;
            align-items: center;
            gap: 0.5rem 1rem;
          `,
        },
        data.map(Row({}))
      ),
      footer(
        {
          class: css`
            text-align: center;
            margin-top: 1rem;
          `,
        },
        "The bundle size corresponds to a simple application with a dozen components. ",
        a(
          {
            href: "https://github.com/FredericHeem/component-library-bundle-size",
          },
          "How is it measured?"
        )
      )
    );
  }

  return { ChartBundleSize };
}
