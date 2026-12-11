# BauCss

A CSS-in-JS library in about [35 lines of code](./bau-css.js).

_BauCss_ exports 3 functions: `css`, `keyframes` and `createGlobalStyles`, tagged templates of CSS.
`css` and `keyframes` work like those of [emotion](https://emotion.sh/) and
[goober](https://goober.js.org/), returning a class name or an animation name;
`createGlobalStyles` like goober's, or `createGlobalStyle` in
[styled-components](https://styled-components.com/).

_BauCss_ does not depend on a UI library: a class name is a string, used with
[Bau](https://github.com/grucloud/bau), React, Preact, SolidJS or plain DOM code.

## Bundle size

The bundle sizes measured by [bundlephobia](https://bundlephobia.com/):

![bundle size](../doc/css-in-js-library-bundle-size.svg)

_BauCss_ is between 3 and 26 times smaller than the others.

## Install

```sh
npm install @grucloud/bau-css
```

Import `@grucloud/bau-css` and create the functions:

```js
import BauCss from "@grucloud/bau-css";

const { css, keyframes, createGlobalStyles } = BauCss();
```

This [example](./examples/bau-bau-css/main.js) uses the three functions with
[Bau](https://github.com/grucloud/bau): a global style, an animation, and a class with nested
rules.

```js
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

const bauCss = BauCss();
const { css, keyframes, createGlobalStyles } = bauCss;

const bau = Bau({});
const { p, h1, div } = bau.tags;

const color = "red";
const backgroundColor = "teal";

const rotate = keyframes`
0% {transform: rotate(0deg);}
100% {transform: rotate(360deg);}
`;

createGlobalStyles`
:root {
  background-color: ${backgroundColor};
  font-family: Open-Sans, Helvetica, Sans-Serif;
}
`;

const App = () =>
  div(
    {
      class: css`
        border: ${color} dotted 1px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        & h1 {
          &:hover {
            animation: ${rotate} 4s infinite;
          }
        }
      `,
    },
    h1("Hello BauCss"),
    p("Hover over the title to start the animation"),
  );

document.getElementById("app").replaceChildren(App());
```

## API

### BauCss(options)

Creates the three functions; usually without options, the styles going to the `<head>` of the
page:

```js
const { css, keyframes, createGlobalStyles } = BauCss();
```

The options, both optional:

- `window`: the window whose document gets the styles. Default: the global `window`. To render on
  the server, give a happy-dom or jsdom window.
- `target`: where the `<style>` elements are inserted, an element or a shadow root. Default: the
  `<head>`; a `target` of `null`, an element not found, means the head too. In a shadow root, the
  styles apply to the elements of that shadow root only.

### css

Returns a class name, and inserts its rule, `.bau123 { ... }`, in a `<style>` element:

```js
const className = css`
  color: tomato;
  &:hover {
    color: crimson;
  }
`;
```

- The class name is `bau` followed by a hash of the rule: the same rule gives the same name, in
  every instance of _BauCss_. The `<style>` is inserted the first time only; the next calls compute
  the hash and return the name.
- The rule is written as CSS: nesting, `&`, media queries and the rest are read by the browser.
- Interpolated values are strings or numbers, `0` included; `null` and `undefined` are left out.
- Each value interpolated gives another rule and another class. For a value that changes often,
  like a width following the mouse, set a CSS variable in the `style` attribute and use it in the
  rule, `width: var(--width)`: one class for all the values.

### keyframes

Returns the name of an animation, and inserts its `@keyframes` rule. Interpolate the name in a
rule:

```js
const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;
const className = css`
  animation: ${fadeIn} 0.3s;
`;
```

### createGlobalStyles

Inserts rules as written, for the whole document: the variables of `:root`, `body`, the fonts.
Returns the id of its `<style>` element. Like `css`, the same rules are inserted once.

```js
createGlobalStyles`
  :root {
    --color-primary: teal;
  }
  body {
    margin: 0;
  }
`;
```

### With Bau.js

A component usually creates its styles in its factory, once for all its elements:

```js
export default function card(context) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const className = css`
    padding: 1rem;
  `;

  function Card({ title }) {
    return div({ class: className }, title);
  }

  return { Card };
}
```

A style can also be attached to the element directly, in its `class` prop:

```js
export default function title(context) {
  const { bau, css } = context;
  const { h1 } = bau.tags;

  function Title({ text }) {
    return h1(
      {
        class: css`
          color: tomato;
        `,
      },
      text,
    );
  }

  return { Title };
}
```

`css` runs for each title: it returns the same class each time, and inserts the rule the first time
only. In the factory, it runs once.

### On the server

In Node, give _BauCss_ a window: [happy-dom](https://github.com/capricorn86/happy-dom) or jsdom. The
styles go to the head of its document, with the elements rendered in its body; the HTML of the
page is then sent as is:

```js
import { Window } from "happy-dom";
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

const window = new Window();
const bau = Bau({ window });
const { css } = BauCss({ window });
const { h1 } = bau.tags;

const className = css`
  color: tomato;
`;
window.document.body.append(h1({ class: className }, "Hello"));

// <html><head><style id="bau3944709815">.bau3944709815 { ... }</style></head>
// <body><h1 class="bau3944709815">Hello</h1></body></html>
console.log(window.document.documentElement.outerHTML);
await window.happyDOM.close();
```

The class names are hashes of the rules: the browser computes the same names, so a page rendered
again in the browser finds its styles already in the head, and does not insert them twice.

### In a shadow root

A shadow root keeps its styles apart: the CSS of the page does not reach its elements, and its
CSS does not leak out. Its uses: web components, and widgets embedded in other sites, like a
chat button or a payment form, that the CSS of the page must not break.

The styles of the head do not apply in a shadow root: give it as `target`, and the `<style>`
elements go into it, once for each shadow root:

```js
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

class ChatWidget extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: "open" });
    const bau = Bau();
    const { css } = BauCss({ target: shadow });
    const { button } = bau.tags;
    shadow.append(
      button(
        {
          class: css`
            padding: 0.5rem 1rem;
            border-radius: 1rem;
          `,
        },
        "Chat",
      ),
    );
  }
}
customElements.define("chat-widget", ChatWidget);
```

Each `<chat-widget>` in the page gets its own shadow root, styled the same.

## How it works

A CSS-in-JS library usually:

1. builds the CSS string from the template literal;
2. parses it into a syntax tree;
3. turns the nested rules into flat rules;
4. turns the tree back into a string;
5. hashes the string into a class name;
6. inserts a `<style>` element in the document.

_BauCss_ does steps 1, 5 and 6 only. The browser reads
[nested CSS](https://www.w3.org/TR/css-nesting-1/) itself, so there is nothing to parse or
transform: that is where the size goes, and the time spent on each new rule.

Nested CSS is supported by all the current browsers: Chrome and Edge 120, Safari 17.2 and Firefox
117, since 2023. An older browser ignores the nested rules.

## Examples

_BauCss_ works with any UI library, or none. Examples:

- [React with bau-css](./examples/react-bau-css)
- [Bau with bau-css](./examples/bau-bau-css)
- [Vanilla JS with bau-css](./examples/vanillajs-bau-css)

## Editor Support

### VS Code

There is no VS Code extension for _BauCss_. The
[styled-components extension](https://marketplace.visualstudio.com/items?itemName=styled-components.vscode-styled-components),
no longer maintained, works with it: it highlights and completes the CSS of the `css` and
`keyframes` template literals, and of `createGlobalStyles` when it is imported as
`createGlobalStyle`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/14734ab8-63fb-4964-a66b-f630a883286c">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/651f15b9-4db2-485c-8b04-2273e8d30eed">
  <img alt="VS Code screenshot" src="https://github.com/user-attachments/assets/651f15b9-4db2-485c-8b04-2273e8d30eed" width="510px">
</picture>

## Contribution

Report bugs and suggestions on the
[GitHub project](https://github.com/grucloud/bau/tree/main/bau-css).
