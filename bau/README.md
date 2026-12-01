# Bau.js

A small JavaScript library to build reactive user interfaces for the web: about 3 kB minified and gzipped.

No JSX, no templates, no virtual DOM, no compiler: a component is a plain function that returns a real DOM element.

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

See the [guide and the examples](https://github.com/grucloud/bau#readme).

## Tests

```sh
npm test
```
