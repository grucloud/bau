// The language of an app: chosen once, as the page loads, and kept until it loads again. Selecting
// another one reloads the page: the texts never change on a page, tr returns a string.

// The key of a template, its values numbered in their place: tr`Back to ${name}` is "Back to {0}"
const keyOf = (strings) =>
  strings.reduce((key, string, index) => `${key}{${index - 1}}${string}`);

// A translated template cut into its texts and the numbers of its values, in their place, which
// a translation may move: "{1} de {0}" is [1, " de ", 0]. A brace not around a number stays.
const partsOf = (template) => {
  const [first, ...pieces] = template.split("{");
  const parts = first ? [first] : [];
  for (const piece of pieces) {
    const end = piece.indexOf("}");
    const index = piece.slice(0, end);
    if (end > 0 && String(Number(index)) === index) {
      parts.push(Number(index));
      if (end + 1 < piece.length) parts.push(piece.slice(end + 1));
    } else {
      parts.push(`{${piece}`);
    }
  }
  return parts;
};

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
    // The translation of each template, by its strings: the same at each call of a tagged template
    const templates = new WeakMap();
    const templateOf = (strings) => {
      let parts = templates.get(strings);
      if (!parts) {
        const key = keyOf(strings);
        parts = partsOf(messages[key] ?? key);
        templates.set(strings, parts);
      }
      return parts;
    };
    // A text of the app in the language shown: tr("Welcome"), or a template with values,
    // tr`Back to ${name}`; a text without a translation stays as it is
    context.tr = (text, ...values) =>
      typeof text == "string"
        ? messages[text] ?? text
        : templateOf(text)
            .map((part) => (typeof part == "number" ? values[part] : part))
            .join("");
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
