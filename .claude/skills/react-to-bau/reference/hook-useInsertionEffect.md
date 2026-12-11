# useInsertionEffect

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A CSS-in-JS library creates its styles while the components render. They must be in the page
before any code measures the layout, or the measure is wrong; inserted during the render, they make
the browser compute the styles again and again. `useInsertionEffect` runs before the layout
effects, to insert the styles there.

Used to:

- insert the `<style>` rules of a CSS-in-JS library: styled-components, Emotion;
- insert a rule computed from props, once per value.

It is meant for library authors: an app rarely calls it.

## React and Bau.js

In Bau.js, bau-css's `css` inserts its `<style>` when it is called, before the element using it is
created. The styles are usually created in the factory, once for all the elements of the component.
Nothing renders again, so there is nothing to time.

```jsx
// React
import { useInsertionEffect } from "react";

const inserted = new Set();

function useCSS(rule) {
  useInsertionEffect(() => {
    if (!inserted.has(rule)) {
      inserted.add(rule);
      const style = document.createElement("style");
      style.textContent = rule;
      document.head.appendChild(style);
    }
  });
}

export default function Title() {
  useCSS(".title { color: tomato; }");
  return <h1 className="title">Hello</h1>;
}
```

```js
// Bau.js, ui/title.js
export default function title(context) {
  const { bau, css } = context;
  const { h1 } = bau.tags;
  // Inserted now, once: before any Title is created
  const className = css`
    color: tomato;
  `;

  function Title() {
    return h1({ class: className }, "Hello");
  }

  return { Title };
}
```

- `useCSS` and its set of rules is `css`: the class name is a hash of the rule, and the rule is
  inserted once, the first time.
- A style can also be attached to the element directly, in its `class` prop:
  ``h1({ class: css`color: tomato;` }, "Hello")``. Called for each element, `css` gives the same
  class and does not insert the rule again; in the factory, it is computed once.
- A style that depends on a prop: a class per variant, created in the factory, or a CSS variable set
  by the prop, ``style: () => `--size: ${size.val}px` ``; see [styling.md](styling.md).
