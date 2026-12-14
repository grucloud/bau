// The language of the app: chosen once, as the page loads. Selecting another one reloads the page.

import type { AppContext } from "./context";

// A language of the app, its code in config.languages: "pt"
export type Language = string;

// A translation: the English text of the app to its text in another language
export type Messages = Record<string, string>;

// The translation files, each loaded when its language is shown: a chunk of its own
const translations = import.meta.glob<Messages>("./locales/*.json", {
  import: "default",
});

// The language of the app, from its config: its languages, and the key of the language selected.
// Loading it sets the language and tr of the context.
export default function i18n(context: AppContext) {
  const { window, config } = context;

  // Whether a code is of a language of the app
  const isLanguage = (code: string | null): code is Language =>
    config.languages.some((language) => language.code === code);

  // The first language of the browser the app has, by its primary subtag: pt-BR and pt-PT are pt.
  // English when it has none of them.
  const browserLanguage = (): Language =>
    window.navigator.languages
      .map((tag) => tag.split("-")[0])
      .find(isLanguage) ?? "en";

  // The language to show: the one selected on a previous visit, or the browser's
  const selectedOrBrowserLanguage = (): Language => {
    const selected = window.localStorage.getItem(config.languageStorageKey);
    return isLanguage(selected) ? selected : browserLanguage();
  };

  // The translation of a language, its file only; English, the language of the texts, needs none
  const loadMessages = async (language: Language): Promise<Messages> =>
    language == "en" ? {} : translations[`./locales/${language}.json`]();

  // The app in a language, its translation loaded: tr in the context, and the document in it
  const applyLanguage = ({
    language,
    messages,
  }: {
    language: Language;
    messages: Messages;
  }) => {
    context.language = language;
    // An English text of the app in the language shown; a text without a translation stays in
    // English
    context.tr = (text) => messages[text] ?? text;
    // For screen readers and spell checkers
    window.document.documentElement.lang = language;
    window.document.title = context.tr(config.title);
  };

  // Loads the language to show, and applies it: in English when its translation can't be loaded
  const loadLanguage = () => {
    const language = selectedOrBrowserLanguage();
    return loadMessages(language)
      .then((messages) => applyLanguage({ language, messages }))
      .catch(() => applyLanguage({ language: "en", messages: {} }));
  };

  // A language selected by the user: kept for the next visits, over the browser's, and shown by
  // loading the page again
  const selectLanguage = (language: Language) => {
    window.localStorage.setItem(config.languageStorageKey, language);
    window.location.reload();
  };

  return { loadLanguage, selectLanguage };
}
