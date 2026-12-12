export default function (context) {
  const { bau, css } = context;
  const { div, h1, h2, p } = bau.tags;

  const className = css`
    & h1 {
      font-size: clamp(2.5rem, 8vw, 3.5rem);
      margin: 0.5rem 0;
    }
    & h2 {
      font-size: clamp(1.75rem, 6vw, 3rem);
      margin: 0.5rem 0;
    }
    & p {
      font-size: clamp(1.125rem, 3vw, 1.5rem);
      color: var(--color-emphasis-900);
      margin: 0.5rem 0;
    }
  `;

  function Hero({ name, text, tagLine }) {
    return div(
      {
        class: className,
      },
      h1(name),
      h2(text),
      p(tagLine)
    );
  }

  return { Hero };
}
