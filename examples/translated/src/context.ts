// The context given to every component factory: bau, css, the config, tr, the language shown and
// selectLanguage.

import type { Context } from "@grucloud/bau-ui/context";
import type { Language, Tr } from "@grucloud/bau-i18n";

export type Config = {
  // The languages of the app: English, the language of its texts, then those with a translation
  // file in src/locales. Each is named in itself: a reader finds their own whatever the language shown.
  languages: Language[];
  // The name of the app, in English: the title of the page, and the brand of the header
  title: string;
  // The key of the language the user selects, in localStorage: unique to this app
  languageStorageKey: string;
};

// The context of bau-ui types config as any, and tr for a text only
export type AppContext = Omit<Context, "config" | "tr"> & {
  config: Config;
  // A text in the language of the page: tr("Welcome"), or a template with values, tr`Shown in ${name}.`
  tr: Tr;
  // The language of the page, its code, fixed until it is loaded again
  language: string;
  // Keeps a language for the next visits, and loads the page again in it
  selectLanguage: (code: string) => void;
};
