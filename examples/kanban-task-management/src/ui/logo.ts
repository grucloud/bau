// The logo: a mark and the name. The mark alone in the mobile header.

import type { AppContext } from "../context";

export default function logo(context: AppContext) {
  const { bau, css, config } = context;
  const { a, span } = bau.tags;

  const className = css`
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--text);
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    & .mark {
      display: inline-flex;
      align-items: flex-start;
      gap: 3px;
      height: 25px;
      & i {
        width: 6px;
        border-radius: 2px;
        background-color: var(--accent);
      }
      & i:nth-child(1) {
        height: 25px;
      }
      & i:nth-child(2) {
        height: 17px;
        opacity: 0.75;
      }
      & i:nth-child(3) {
        height: 11px;
        opacity: 0.5;
      }
    }
  `;

  const Mark = () => span({ class: "mark", "aria-hidden": "true" }, bau.tags.i(), bau.tags.i(), bau.tags.i());

  function Logo({ markOnly = false }: { markOnly?: boolean } = {}) {
    return a(
      { class: className, href: `${config.base}/`, "aria-label": markOnly ? "Kanban, home" : undefined },
      Mark(),
      markOnly ? "" : "kanban",
    );
  }

  return { Logo };
}
