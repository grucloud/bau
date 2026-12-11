export default function ({ bau, css }) {
  const { footer, span } = bau.tags;

  const className = css`
    grid-area: footer;
    min-height: 4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--font-color-secondary);
  `;

  function Footer() {
    return footer(
      {
        class: className,
      },
      span("Released under the MIT License."),
      span(`Copyright © ${new Date().getFullYear()}`)
    );
  }

  return { Footer };
}
