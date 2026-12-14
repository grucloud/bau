import type { AppContext } from "../context";

// The content of the page, each text in the language of the page: tr("..."), or tr`...${value}...`
// for a text with values
export default function appMain(context: AppContext) {
  const { bau, config, css, language, tr } = context;
  const { h1, main, p } = bau.tags;
  // The language of the page, named in itself
  const { name } = config.languages.find(({ code }) => code == language)!;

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
      ),
      // Translated by its key, "This page is in {0}.", its value in its place
      p(tr`This page is in ${name}.`)
    );
  }

  return { AppMain };
}
