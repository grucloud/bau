import type { AppContext } from "../context";

export default function appFooter(context: AppContext) {
  const { bau, css, tr } = context;
  const { footer } = bau.tags;

  const className = css`
    padding: 1rem 1.5rem;
    border-top: 1px solid var(--color-border-subtle);
    color: var(--color-content-secondary);
  `;

  function AppFooter() {
    return footer({ class: className }, tr("Made with Bau.js"));
  }

  return { AppFooter };
}
