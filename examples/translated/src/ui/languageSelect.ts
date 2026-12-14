import type { AppContext } from "../context";
import i18n from "../i18n";

// Selects the language of the app among those it has, each named in itself: the page loads again in it
export default function languageSelect(context: AppContext) {
  const { bau, css, config, tr, language } = context;
  const { label, option, select, span } = bau.tags;
  const { selectLanguage } = i18n(context);

  const className = css`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    & select {
      font: inherit;
      padding: 0.25rem 0.5rem;
    }
  `;

  const change = (event: Event) =>
    selectLanguage((event.currentTarget as HTMLSelectElement).value);

  function LanguageSelect() {
    return label(
      { class: className },
      span(tr("Language")),
      select(
        { name: "language", onchange: change },
        config.languages.map(({ code, name }) =>
          // Named in its own language: lang tells screen readers how to say it
          option({ value: code, lang: code, selected: language == code }, name)
        )
      )
    );
  }

  return { LanguageSelect };
}
