// The language of an app: chosen once, as the page loads, and kept until it loads again. Selecting
// another one reloads the page: the texts never change on a page, tr returns a string.
export default function BauI18n(context, options) {
  const { languages, storageKey, load } = options ?? {};
  if (!Array.isArray(languages) || languages.length == 0) {
    throw new TypeError("BauI18n: languages must be a non empty array");
  }
  if (typeof storageKey != "string") {
    throw new TypeError("BauI18n: storageKey must be a string");
  }
  if (typeof load != "function") {
    throw new TypeError("BauI18n: load must be a function");
  }
  const { window } = context;
  // The language the texts of the app are written in, the first: it needs no translation
  const sourceLanguage = languages[0].code;

  // Whether a code is of a language of the app
  const isLanguage = (code) =>
    languages.some((language) => language.code === code);

  // The first language of the browser the app has, by its primary subtag: pt-BR and pt-PT are
  // pt. The source language when it has none of them.
  const browserLanguage = () =>
    window.navigator.languages
      .map((tag) => tag.split("-")[0])
      .find(isLanguage) ?? sourceLanguage;

  // The language to show: the one selected on a previous visit, or the browser's
  const selectedOrBrowserLanguage = () => {
    const selected = window.localStorage.getItem(storageKey);
    return isLanguage(selected) ? selected : browserLanguage();
  };

  // The translation of a language: its text in that language by the text of the source
  const loadMessages = async (language) =>
    language == sourceLanguage ? {} : load(language);

  // The app in a language: its code and tr in the context, the document in it
  const applyLanguage = ({ language, messages }) => {
    context.language = language;
    // A text of the app in the language shown; a text without a translation stays as it is
    context.tr = (text) => messages[text] ?? text;
    // For screen readers and spell checkers
    window.document.documentElement.lang = language;
  };

  // Loads the language to show, and applies it: in the source language when its translation
  // can't be loaded
  const loadLanguage = async () => {
    const language = selectedOrBrowserLanguage();
    try {
      applyLanguage({ language, messages: await loadMessages(language) });
    } catch {
      applyLanguage({ language: sourceLanguage, messages: {} });
    }
  };

  // A language selected by the user: kept for the next visits, over the browser's, and shown by
  // loading the page again
  const selectLanguage = (language) => {
    window.localStorage.setItem(storageKey, language);
    window.location.reload();
  };

  return { loadLanguage, selectLanguage };
}
