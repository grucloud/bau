# Bau.js

A small JavaScript library to build reactive user interfaces for the web: about 3 kB minified and gzipped.

A component is a plain function that returns a real DOM element. Bau needs no JSX, virtual DOM, or compiler.

## Install

```sh
npm install @grucloud/bau
```

## Example

```js
import Bau from "@grucloud/bau";

const bau = Bau();
const { button, span } = bau.tags;

const counter = bau.state(0);

const Counter = () =>
  span(
    "❤️ ",
    counter,
    " ",
    button({ onclick: () => ++counter.val }, "👍"),
    button({ onclick: () => --counter.val }, "👎")
  );

document.getElementById("app").replaceChildren(Counter());
```

## Documentation

See the [guide and examples](https://github.com/grucloud/bau#readme) and the [template guide](https://github.com/grucloud/bau/blob/main/doc/template.md).

## Tests

```sh
npm test
```

Use `npm test -- --project server` to run only the two Happy DOM CPU variants.
