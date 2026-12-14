# Translated App

An app shown in English, Portuguese or Italian, translated with [bau-i18n](../../bau-i18n) and the `tr` function of the [bau-ui](../../bau-ui) context. It starts in the language of the browser; a language the user selects overrides it, and is kept for the next visits.

## Workflow

Install the dependencies from the root of the repository:

```sh
pnpm install
```

Start a development server:

```sh
npm run dev
```

Build a production version, and preview it:

```sh
npm run build
npm run preview
```

## How it works

### The texts and their translations

The texts of the app are written in English, in the components: English is the language of the source. Each other language has a JSON file in [src/locales](./src/locales), mapping each English text to its translation:

```json
{
  "Welcome": "Bem-vindo",
  "Made with Bau.js": "Feito com Bau.js"
}
```

- **JSON:** Vite imports it with no plugin and no parser, translators can edit it, and it is checked by any editor.
- **The English text is the key:** the components read as the page does, `tr("Welcome")`, not `tr("main.title")`. A text without a translation shows in English instead of a key.
- **One file per language, loaded on demand:** `import.meta.glob` makes each file a chunk of its own, fetched when its language is shown. English needs no file.

### One language per page load

The language is chosen once, as the page loads, and stays until the page loads again: selecting another language reloads the page. So the texts never change on a page, and the app needs no state for them: `tr` returns a string, the components render it once.

The cost: a reload when the language changes, rare, the loader showing again; what the page held, a scroll position or a field being typed, is lost. For an app whose texts must change in place, keep the translation in a state, and make `tr` return a state derived from it, which bau updates as a child or a prop.

### tr, on the context

`createContext()` of bau-ui gives a `tr` returning the text unchanged. [src/main.ts](./src/main.ts) creates the i18n of the app with [bau-i18n](../../bau-i18n), from the config, and loads the language: `loadLanguage()` replaces `tr` with one returning the text in the language of the page, once its translation is loaded.

```ts
const { loadLanguage, selectLanguage } = BauI18n(context, {
  languages: config.languages,
  storageKey: config.languageStorageKey,
  load: (language) => translations[`./locales/${language}.json`](),
});
context.selectLanguage = selectLanguage;
await loadLanguage();
```

A component takes `tr` from the context, like `bau` and `css`:

```ts
h1(tr("Welcome"));
input({ placeholder: tr("Search") });
```

A text with values is a template, tagged with `tr`: its key is the text with each value numbered in its place, `{0}`, `{1}`, so a translation may move them.

```ts
p(tr`This page is in ${name}.`);
```

```json
{ "This page is in {0}.": "Esta página está em {0}." }
```

The language of the document, `<html lang>`, and the title of the page are set with it.

### The language

`loadLanguage()` chooses the language and loads its translation:

- **At the start:** the language selected on a previous visit, or the first language of the browser the app has, `navigator.languages`, by its primary subtag: `pt-BR` and `pt-PT` show Portuguese. English otherwise. The app is shown once its translation is loaded, without an English flash before it.
- **Selected by the user:** [src/ui/languageSelect.ts](./src/ui/languageSelect.ts) lists each language named in itself, "English", "Português" and "Italiano", so a reader finds theirs whatever the language shown, and calls `context.selectLanguage`. The choice is kept in `localStorage`, under the key of the config of the context, `config.languageStorageKey`, set in [src/main.ts](./src/main.ts): `bau-example-translated:language`, unique to this app. Then the page loads again.

### The loader

Until the translation of the language shown is loaded, [index.html](./index.html) shows the name of the app above a spinner, in CSS only: it is in the page before any script runs. It is the content of `#app`, which the app replaces once ready, removing it. It shows after 0.3 seconds, so a fast load doesn't flash it, and is a `role="status"` labelled "Loading" for screen readers. When the translation can't be loaded, the app shows in English rather than the spinner forever.

### Adding a language

1. Add its file, `src/locales/es.json`, with a translation of each English text.
2. Add it to `config.languages` in [src/main.ts](./src/main.ts): `{ code: "es", name: "Español" }`.

## End-to-end tests

The e2e tests use [Playwright](https://playwright.dev) with its headless Chromium (`npx playwright install chromium` once). They build nothing: run `npm run build` first, then:

```sh
npm run test:e2e
```

They check the language of the browser, English, Portuguese, Italian or one the app doesn't have, and that only its translation file is fetched; a language the user selects, the page loaded again in it, and kept for the next visits; and fail on any JavaScript error.
