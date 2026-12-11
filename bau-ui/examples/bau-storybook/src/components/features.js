export default function (context) {
  const { bau, css } = context;
  const { div, h2 } = bau.tags;

  // As many columns of at least 16rem as fit, one on a phone
  const className = css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    align-items: start;
    gap: 1rem;
    & .feature {
      border: 1px solid var(--color-emphasis-200);
      box-shadow: var(--shadow-m);
      border-radius: 0.5rem;
      padding: 1rem;
      & h2 {
        font-size: 1.1rem;
        margin: 0 0 0.5rem 0;
      }
      & p {
        color: var(--font-color-secondary);
        margin: 0 0 0.5rem 0;
      }
    }
  `;

  const Feature = ({ title, Content }) =>
    div({ class: "feature" }, h2(title), div(Content()));

  function Features({ featuresContent }) {
    return div(
      {
        class: className,
      },
      featuresContent.map(Feature)
    );
  }

  return { Features };
}
