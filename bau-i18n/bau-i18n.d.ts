/** A language of the app: its code, "pt", and its name in itself, "Português". */
export type Language = { code: string; name: string };

/** A translation: the text of the app in its source language to its text in another one. */
export type Messages = Record<string, string>;

export type I18nOptions = {
  /** The languages of the app, the language its texts are written in first. */
  languages: readonly Language[];
  /** The key of the language the user selects, in localStorage: unique to the app. */
  storageKey: string;
  /** The translation of a language other than the source one. */
  load: (code: string) => Promise<Messages>;
};

/**
 * A text of the app in the language shown: tr("Welcome"); or a template with values,
 * tr`Back to ${name}`, translated by its key "Back to {0}", its values numbered in their place.
 * A text without a translation stays as it is.
 */
export type Tr = {
  (text: string): string;
  (strings: TemplateStringsArray, ...values: unknown[]): string;
};

/** What BauI18n reads, the window, and sets once the language is loaded: language and tr. */
export type I18nContext = {
  window: Window;
  language?: string;
  tr?: Tr;
};

export type I18n = {
  /**
   * Loads the language selected on a previous visit, or the browser's, then sets context.language,
   * context.tr and the lang of the document. In the source language when its translation can't
   * be loaded: never rejects.
   */
  loadLanguage: () => Promise<void>;
  /** Keeps a language for the next visits, and loads the page again in it. */
  selectLanguage: (code: string) => void;
};

export default function BauI18n(
  context: I18nContext,
  options: I18nOptions
): I18n;
