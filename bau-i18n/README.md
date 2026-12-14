# Bau i18n

`@grucloud/bau-i18n` translates a Bau.js app. It shows the app in the language the user selected on a previous visit, or else in the first language of the browser the app has, and loads the translation of that language only.

The language is chosen once, as the page loads, and kept until the page loads again: selecting another language reloads the page. So the texts never change on a page, and `tr` returns a plain string.

## Example

Run the [translated example](../examples/translated), in English, Portuguese or Italian:

```sh
pnpm --dir examples/translated dev
```

## Usage

The texts of the app are written in one language, the source, English here. Each other language has a JSON file mapping each text to its translation, `src/locales/pt.json`:

```json
{
  "Welcome": "Bem-vindo",
  "Made with Bau.js": "Feito com Bau.js"
}
```

`BauI18n` takes the context of the app and its options, and returns `loadLanguage` and `selectLanguage`:

```js
// src/main.js
import BauI18n from "@grucloud/bau-i18n";
import { createContext } from "@grucloud/bau-ui/context";

const context = createContext();

// Each translation file a chunk of its own, fetched when its language is shown
const translations = import.meta.glob("./locales/*.json", {
  import: "default",
});

const { loadLanguage, selectLanguage } = BauI18n(context, {
  // The source language first: it needs no translation. Each named in itself.
  languages: [
    { code: "en", name: "English" },
    { code: "pt", name: "Português" },
  ],
  // The key of the language selected, in localStorage: unique to the app
  storageKey: "my-app:language",
  load: (language) => translations[`./locales/${language}.json`](),
});
context.selectLanguage = selectLanguage;

// Sets context.language, context.tr and the lang of the document
await loadLanguage();
document.getElementById("app").replaceChildren(App(context));
```

A component takes `tr` from the context:

```js
export default function appMain({ bau, tr }) {
  const { h1, main } = bau.tags;
  return { AppMain: () => main(h1(tr("Welcome"))) };
}
```

A text with values is a template tagged with `tr`. Its key is the text, each value numbered in its place, `{0}`, `{1}`: a translation may move them.

```js
tr`Back to ${name}`; // "Back to {0}"
tr`Photo ${index} of ${count}`; // "Photo {0} of {1}"
```

```json
{
  "Back to {0}": "Voltar para {0}",
  "Photo {0} of {1}": "Foto {0} de {1}"
}
```

A language select calls `context.selectLanguage(code)` when it changes.

## API

### `BauI18n(context, { languages, storageKey, load })`

- `context`: the context of the app; `context.window` is read, `context.language` and `context.tr` are set by `loadLanguage`.
- `languages`: the languages of the app, `{ code, name }`, the source language first.
- `storageKey`: the key of the language selected, in `localStorage`.
- `load(code)`: resolves to the translation of a language other than the source.

Throws a `TypeError` when an option is missing.

### `loadLanguage()`

Chooses the language to show:

1. the language selected on a previous visit, kept in `localStorage`;
2. the first language of the browser, `navigator.languages`, the app has, by its primary subtag: `pt-BR` and `pt-PT` are `pt`;
3. the source language.

Then loads its translation, and sets:

- `context.language`: its code;
- `context.tr`: the text in that language, `tr("Welcome")`, or a template with its values, `` tr`Back to ${name}` ``, translated by its key `"Back to {0}"`; a text without a translation stays as it is;
- `document.documentElement.lang`, for screen readers and spell checkers.

When the translation can't be loaded, the app is in the source language. It never rejects.

### `selectLanguage(code)`

Keeps a language in `localStorage`, over the browser's for the next visits, and loads the page again in it.

## Tests

```sh
npm test
npm run test:coverage
```
