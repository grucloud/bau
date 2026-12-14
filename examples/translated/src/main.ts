import BauI18n, { type Messages } from "@grucloud/bau-i18n";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import app from "./ui/app";

const config = {
  title: "Translated App",
  languages: [
    { code: "en", name: "English" },
    { code: "pt", name: "Português" },
    { code: "it", name: "Italiano" },
  ],
  languageStorageKey: "bau-example-translated:language",
};
const context = createContext({ config }) as AppContext;

// The translation files, each a chunk of its own, fetched when its language is shown
const translations = import.meta.glob<Messages>("./locales/*.json", {
  import: "default",
});
const { loadLanguage, selectLanguage } = BauI18n(context, {
  languages: config.languages,
  storageKey: config.languageStorageKey,
  load: (language) => translations[`./locales/${language}.json`](),
});
context.selectLanguage = selectLanguage;

// Shown once its translation is loaded, in place of the loader of index.html: no English flash
// before it
await loadLanguage();
document.title = context.tr(config.title);
const { App } = app(context);
document.getElementById("app")!.replaceChildren(App());
