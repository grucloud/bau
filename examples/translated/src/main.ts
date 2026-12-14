import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import i18n from "./i18n";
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

// Shown once its translation is loaded, in place of the loader of index.html: no English flash
// before it
await i18n(context).loadLanguage();
const { App } = app(context);
document.getElementById("app")!.replaceChildren(App());
