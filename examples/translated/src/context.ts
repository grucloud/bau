// The context given to every component factory: bau, css, the config, tr, and the language shown.

import type { Context } from "@grucloud/bau-ui/context";
import type { Language } from "./i18n";

export type Config = {
  // The languages of the app: English, the language of its texts, then those with a translation
  // file in src/locales. Each is named in itself: a reader finds their own whatever the language shown.
  languages: { code: string; name: string }[];
  // The name of the app, in English: the title of the page, and the brand of the header
  title: string;
  // The key of the language the user selects, in localStorage: unique to this app
  languageStorageKey: string;
};

// The context of bau-ui types config as any
export type AppContext = Omit<Context, "config"> & {
  config: Config;
  // The language of the page, fixed until it is loaded again
  language: Language;
};
