# slugify

Makes the id of a heading from its text, written with [riocuru](https://www.npmjs.com/package/riocuru).

```js
import { slugify } from "./slugify.js";

slugify("Getting started!"); // "getting-started"
slugify("fooBar and APIs"); // "foo-bar-and-apis"
slugify("Crème brûlée & Straße"); // "creme-brulee-and-strasse"
```

It gives the same ids as `slugify(text)` of `@sindresorhus/slugify` 2.2.1. There are no options.

`letters.js` has the latin letters of the other ones, such as `ß` or `д`. They come from [@sindresorhus/transliterate](https://github.com/sindresorhus/transliterate) (MIT License, Copyright Sindre Sorhus).
