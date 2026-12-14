import type { AppContext } from "../context";

// The content of the page: each text is a function, tr("..."), to follow the language
export default function appMain(context: AppContext) {
  const { bau, css, tr } = context;
  const { h1, main, p } = bau.tags;

  const className = css`
    max-width: 40rem;
    padding: 2rem 1.5rem;
    & h1 {
      margin-bottom: 1rem;
    }
    & p + p {
      margin-top: 0.75rem;
    }
  `;

  function AppMain() {
    return main(
      { class: className },
      h1(tr("Welcome")),
      p(
        tr(
          "This page is shown in the language of your browser. Select another one at the top: it is kept for your next visits."
        )
      ),
      p(
        tr(
          "Each text of the app is written in English, then translated with the tr function of the context."
        )
      )
    );
  }

  return { AppMain };
}
