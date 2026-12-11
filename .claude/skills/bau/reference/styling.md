# Styling

How to style Bau components with [bau-css](../../../../bau-css), give a class as an array, change
the style with a state, and add custom CSS to the components of
[bau-ui](https://grucloud.github.io/bau/bau-ui).

## bau-css

`BauCss()` returns three tagged templates, usually put on the context with `bau`:

- `css` returns a class name, and inserts its rule in the head, once;
- `keyframes` returns the name of an animation;
- `createGlobalStyles` inserts rules as written: `:root` variables, `body`, fonts.

```js
// context.js
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

export default function createContext() {
  return { bau: Bau(), ...BauCss() };
}
```

With bau-ui, `createContext` from `@grucloud/bau-ui/context` gives them, with the global styles
and the theme variables of bau-ui.

### A class in the factory

A component usually creates its class in its factory, once for all its elements. Nested rules,
pseudo-classes and media queries are written as CSS, with `&` for the element:

```js
export default function card(context) {
  const { bau, css } = context;
  const { article, h2 } = bau.tags;

  const className = css`
    padding: 1rem;
    border-radius: 0.5rem;
    & h2 {
      font-size: 1.2rem;
    }
    &:hover {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    @media (min-width: 40rem) {
      padding: 2rem;
    }
  `;

  function Card({ title }, ...children) {
    return article({ class: className }, h2(title), ...children);
  }

  return { Card };
}
```

### A class on the element

`css` can also be called in the `class` property. It returns the same class each time, and
inserts the rule the first time only:

```js
h1(
  {
    class: css`
      color: tomato;
    `,
  },
  "Title",
);
```

### Keyframes and global styles

```js
const { css, keyframes, createGlobalStyles } = context;

createGlobalStyles`
  :root {
    --color-accent: teal;
  }
  body {
    margin: 0;
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

const className = css`
  color: var(--color-accent);
  animation: ${fadeIn} 0.3s;
`;
```

### A value that changes often

Each value interpolated in `css` gives another rule and another class. For a value that changes
often, like a width following the mouse, set a CSS variable in the `style` property, and use it in
the rule: one class for all the values.

```js
const widthState = bau.state(100);

const className = css`
  width: var(--width);
`;

div({ class: className, style: () => `--width: ${widthState.val}px` });
```

## The class property

`class` takes a string, or an array of classes:

- the empty values, `false`, `null`, `undefined` and `""`, are left out;
- the others are joined with a space.

```js
div({ class: ["card", isNew && "new"] });
// <div class="card"> when isNew is false
```

Prefer an array to joining the classes in a string: the empty values need no care.

A component that takes a `class` prop adds it to its own, in an array. The caller's class can be
an array too: nested arrays are flattened.

```js
function Card({ class: classProp, title }, ...children) {
  return article({ class: [className, classProp] }, h2(title), ...children);
}

Card({ class: ["featured", isNew && "new"], title: "News" });
// <article class="bau123 featured"> when isNew is false
```

## Conditional CSS

A function given as `class` is reactive: it runs again when a state it reads changes.

### A modifier class

The usual way: one `css` rule, with a nested rule for each modifier, and the modifier added by the
function. One class is created, whatever the states:

```js
export default function todoItem(context) {
  const { bau, css } = context;
  const { li } = bau.tags;

  const className = css`
    padding: 0.5rem;
    &.done {
      text-decoration: line-through;
      opacity: 0.6;
    }
    &.urgent {
      color: crimson;
    }
  `;

  function TodoItem({ todo, done, urgent }) {
    return li(
      {
        class: () => [className, done.val && "done", urgent.val && "urgent"],
        onclick: () => (done.val = !done.val),
      },
      todo,
    );
  }

  return { TodoItem };
}
```

### An attribute

When the state is already an attribute, style the attribute: no class to add.
`aria-selected`, `aria-current`, `aria-expanded`, `disabled`, `:checked` tell the state to the
assistive technologies too:

```js
const className = css`
  &[aria-current="page"] {
    font-weight: bold;
  }
  &:disabled {
    opacity: 0.5;
  }
`;

a({
  class: className,
  href: path,
  "aria-current": () => (pathnameState.val == path ? "page" : "false"),
});
```

### One class or another

Two rules, and the function picks one:

```js
const onClass = css`
  color: green;
`;
const offClass = css`
  color: gray;
`;

span({ class: () => (onState.val ? onClass : offClass) }, "Status");
```

### The style property

For one value, a function given as `style` returns a string:

```js
p({ style: () => (errorState.val ? "color: crimson" : "") }, "Message");
```

A style object is not supported: give a string.

## Custom CSS for bau-ui components

A bau-ui component is a factory too: `button(context, options)` returns `{ Button }`, and
`Button(props, ...children)` renders it. Its style comes from its options, the theme variables, and the classes added.

### The options

The options set the look of every instance: `variant` (`plain`, `outline`, `solid`), `color`
(`neutral`, `primary`, `success`, `danger`, `warning`) and `size` (`sm`, `md`, `lg`). The props of
an instance override them:

```js
import button from "@grucloud/bau-ui/button";

const { Button } = button(context, { variant: "solid", color: "primary" });

Button({ onclick: save }, "Save");
Button({ color: "danger", onclick: remove }, "Delete");
```

### The theme variables

bau-ui reads CSS variables, declared on `:root`: `--global-radius`, `--font-family`,
`--color-primary`, `--shadow-m`... Set one in a class to change it for an element and its
children; the order of the rules does not matter:

```js
const { Button } = button(context, {
  class: css`
    --global-radius: 2rem;
  `,
});
```

Set them in `createGlobalStyles`, in `:root`, to change them for the whole app.

### A class through the factory

`options.class` is added to every instance, the `class` prop to one:

```js
export default function toolbar(context) {
  const { bau, css } = context;
  const { div } = bau.tags;

  // Every button of the toolbar
  const { Button } = button(context, {
    variant: "outline",
    class: css`
      && {
        text-transform: uppercase;
        font-weight: normal;
      }
      &&.md {
        padding: 0.5rem 1.5rem;
      }
    `,
  });

  const wideClass = css`
    && {
      width: 10rem;
    }
  `;

  function Toolbar() {
    return div(
      Button("Copy"),
      // This one only
      Button({ class: wideClass }, "Paste"),
    );
  }

  return { Toolbar };
}
```

**Double the class, `&&`.** The rules of bau-ui have one class, `.bau123`, like yours, and they are
inserted when the factory runs, after yours: at the same weight, the last rule wins, so bau-ui's.
`&&` gives your rules two classes, `.bau456.bau456`: they win whatever the order.

The rules of a size, a variant or a color have two classes, `.bau123.md`: to change one of them,
like the padding of the `md` size, add the modifier to yours, `&&.md`, or set it for all the sizes
with `&&.sm, &&.md, &&.lg`.

### A factory of your own

To give a bau-ui component the style of the app, wrap it in a factory of your own. It adds its
class, and forwards the one of its caller, in an array:

```js
import modal from "@grucloud/bau-ui/modal";

export default function dialog(context, options = {}) {
  const { css } = context;

  const className = css`
    && {
      max-width: 30rem;
      border-radius: 0.5rem;
    }
    & header {
      font-weight: bold;
    }
  `;

  return modal(context, { ...options, class: [className, options.class] });
}
```

`dialog(context)` is used like `modal(context)`, returning `{ Modal, open, close }`, and
`dialog(context, { class: "flush" })` adds a class of its caller.
