# Components

A Bau component is a function that returns a real DOM element. To share the Bau instance, the CSS
functions and the configuration without global variables, components are created with dependency
injection: a function takes a _context_ and returns an object with the component, keyed by its
name: `const { Header } = header(context)`.

CSS comes from [bau-css](../../../../bau-css), a CSS-in-JS library in about 35 lines of code.

Let's start with a simple example and refactor it step by step.

```js
// main.js
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

const bau = Bau();
const { css } = BauCss();

const { div } = bau.tags;

const className = css`
  background: red;
`;

const MyMainComponent = ({ city }) => div({ class: className }, city);

const element = MyMainComponent({ city: "Fortaleza" }); // a native HTMLDivElement

document.getElementById("app")?.replaceChildren(element);
```

## The context

Let's move the creation of Bau and BauCss into a function called `createContext`.

The context also gets a function `t`, short for translate. For now it returns its input; if the
site needs translations, replace it with your implementation.

It also holds a _config_ object for static information.

```js
// context.js
import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

export default function createContext() {
  return {
    bau: Bau(),
    ...BauCss(), // css, keyframes and createGlobalStyles
    t: (text) => text, // translation
    config: { title: "My Super Duper App" },
  };
}
```

Now `main.js` uses `createContext`:

```js
// main.js
import createContext from "./context";

const context = createContext();
const { bau, css } = context;
const { div } = bau.tags;

const className = css`
  background: red;
`;

const MyMainComponent = ({ city }) => div({ class: className }, city);

document
  .getElementById("app")
  ?.replaceChildren(MyMainComponent({ city: "Fortaleza" }));
```

## A component in its own file

Let's move _MyMainComponent_ into its own file. The component is wrapped in a function that takes
the context: the _component factory_.

```js
// MyMainComponent.js
export default function (context) {
  const { bau, css, t } = context;
  const { div, label } = bau.tags;

  // Created once, when the factory is called
  const className = css`
    background: red;
  `;

  function MyMainComponent({ city }) {
    return div({ class: className }, label(t("City:")), city);
  }

  return { MyMainComponent };
}
```

`main.js` calls the factory with the context to get the component:

```js
// main.js
import createContext from "./context";
// By convention, the name of a component factory starts with a lower case
import myMainComponent from "./MyMainComponent";

const context = createContext();

const { MyMainComponent } = myMainComponent(context);

document
  .getElementById("app")
  ?.replaceChildren(MyMainComponent({ city: "Fortaleza" }));
```

The factory runs once: the styles, the sub-components and the states shared by all the instances
are created there. The component runs for each instance: a state created in it belongs to that
instance.

## Composing components

A header component, with the same pattern:

```js
// Header.js
export default function (context) {
  const { bau, css } = context;
  const { h1, header } = bau.tags;

  const className = css`
    border: 1px dashed lightgray;
  `;

  function Header({ title }) {
    return header({ class: className }, h1(title));
  }

  return { Header };
}
```

_MyMainComponent_ creates the header from the same context, and inserts it into its tree:

```js
// MyMainComponent.js
import header from "./Header";

export default function (context) {
  const { bau, css, t, config } = context;
  const { div, label } = bau.tags;

  const { Header } = header(context);

  const className = css`
    background: red;
  `;

  function MyMainComponent({ city }) {
    return div(
      Header({ title: config.title }),
      div({ class: className }, label(t("City:")), city),
    );
  }

  return { MyMainComponent };
}
```

Every component can follow this pattern. For React developers, it replaces
[createContext](https://react.dev/reference/react/createContext) and
[useContext](https://react.dev/reference/react/useContext).

To make these components reactive, see [reactivity.md](reactivity.md). For the structure of a
whole app, with stores, routes and dialogs, see [app.md](app.md), [stores.md](stores.md) and [dialogs.md](dialogs.md).
