// A path that doesn't exist

import type { AppContext } from "../context";

export default function pageNotFound(context: AppContext) {
  const { bau, css, config } = context;
  const { section, h1, p, a } = bau.tags;

  const className = css`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    height: 100%;
    padding: 2rem 1rem;
    text-align: center;
    & h1 {
      font-size: 1.5rem;
    }
    & p {
      color: var(--muted);
      font-size: 1rem;
    }
  `;

  function PageNotFound() {
    return section(
      { class: className, "aria-labelledby": "board-title" },
      h1({ id: "board-title" }, "Page not found"),
      p("This page doesn't exist."),
      a({ class: "btn btn-primary btn-lg", href: `${config.base}/` }, "Go to the boards"),
    );
  }

  return { PageNotFound };
}
