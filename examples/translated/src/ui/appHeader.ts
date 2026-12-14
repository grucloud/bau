import type { AppContext } from "../context";
import languageSelect from "./languageSelect";

// The name of the app and the language select
export default function appHeader(context: AppContext) {
  const { bau, css, config, tr } = context;
  const { header, span } = bau.tags;
  const { LanguageSelect } = languageSelect(context);

  const className = css`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid var(--color-border-subtle);
    & .brand {
      font-weight: bold;
      font-size: 1.25rem;
    }
  `;

  function AppHeader() {
    return header(
      { class: className },
      span({ class: "brand" }, tr(config.title)),
      LanguageSelect()
    );
  }

  return { AppHeader };
}
