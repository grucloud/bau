# useContext

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A value needed by many components deep in the tree has to be passed as a prop through every
component in between, even those that do not use it: prop drilling. A context gives it to all the
components below a Provider, without props.

Used to:

- the user signed in, and the functions to sign in and out;
- the theme, light or dark;
- the language and the translations;
- a setting of the app, like the url of the API;
- a store shared by a part of the app, with `useReducer`.

## React and Bau.js

React's `createContext` and `useContext` pass values down the tree, from a Provider to all the
components below it. In Bau.js, the factory pattern replaces them: the context, `{ bau, css, config,
stores }`, is given to every component factory, which gives it to the factories of its
sub-components, and destructures what it needs. There is no Provider and no `useContext`. What a
React context holds goes in the context object, depending on what it is: a value set once goes on
the context, data that changes goes to a store, a theme goes to CSS.

## A value set once: the context

```jsx
// React
import { createContext, useContext } from "react";

const UserContext = createContext({ name: "Guest" });

function Greeting() {
  const user = useContext(UserContext);
  return <p>Hello {user.name}</p>;
}

export default function App() {
  return (
    <UserContext.Provider value={{ name: "Ada" }}>
      <Greeting />
    </UserContext.Provider>
  );
}
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import greeting from "./ui/greeting.js";

const context = createContext({ config: {} });
// The value of the Provider, for every factory
context.user = { name: "Ada" };

const { Greeting } = greeting(context);
document.getElementById("app").replaceChildren(Greeting());
```

```js
// Bau.js, ui/greeting.js
export default function greeting(context) {
  const { bau, user } = context;
  const { p } = bau.tags;

  function Greeting() {
    return p("Hello ", user.name);
  }

  return { Greeting };
}
```

- The Provider's value is set on the context in `main.js`, before the factories are called; the
  default value of `createContext` is not needed.
- `useContext(UserContext)` is destructuring the context in the factory: `const { user } = context`.
- A setting of the app, like an API url, goes in `config`: `createContext({ config })`.

## A value that changes: a store

```jsx
// React
import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

function Toolbar() {
  const { user, setUser } = useContext(UserContext);
  return (
    <div>
      <span>Hello {user.name}</span>
      <button onClick={() => setUser({ name: "Grace" })}>Switch user</button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState({ name: "Ada" });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Toolbar />
    </UserContext.Provider>
  );
}
```

```js
// Bau.js, stores/userStore.js
export default function userStore({ bau }) {
  return { user: bau.state({ name: "Ada" }) };
}
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import userStore from "./stores/userStore.js";
import toolbar from "./ui/toolbar.js";

const context = createContext({ config: {} });
// The Provider: the stores, before the factories
context.stores = { user: userStore(context) };

const { Toolbar } = toolbar(context);
document.getElementById("app").replaceChildren(Toolbar());
```

```js
// Bau.js, ui/toolbar.js
export default function toolbar(context) {
  const { bau, stores } = context;
  const { div, span, button } = bau.tags;
  const { user } = stores.user;

  function Toolbar() {
    return div(
      span("Hello ", () => user.val.name),
      button({ onclick: () => (user.val = { name: "Grace" }) }, "Switch user"),
    );
  }

  return { Toolbar };
}
```

- `UserContext.Provider` is the store, set on the context in `main.js` before the factories are
  called. `useContext(UserContext)` is `stores.user`, destructured in the factory.
- `setUser` is setting the state: `user.val = { name: "Grace" }`, or `user.val.name = "Grace"`. Only
  the text reading `user.val.name` is updated, not every component under the Provider.

## A theme: CSS

```jsx
// React
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function Button({ children, ...props }) {
  const { theme } = useContext(ThemeContext);
  return (
    <button {...props} className={`button ${theme}`}>
      {children}
    </button>
  );
}

function ThemeSwitch() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <Button onClick={() => setTheme(theme == "light" ? "dark" : "light")}>
      Toggle theme
    </Button>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeSwitch />
      {/* A subtree with another theme */}
      <ThemeContext.Provider value={{ theme: "dark" }}>
        <section>
          <Button>Always dark</Button>
        </section>
      </ThemeContext.Provider>
    </ThemeContext.Provider>
  );
}
```

The theme is not given to the components. A `data-theme` attribute on the root element of the app,
bound to a `theme` state, switches CSS variables, which the components use. A subtree with another
theme, a nested Provider in React, gets the attribute; the cascade does the rest:

```css
/* Bau.js, style.css */
:root,
[data-theme="light"] {
  --bg: white;
  --fg: black;
}
[data-theme="dark"] {
  --bg: #121212;
  --fg: #e3e3e3;
}
```

```js
// Bau.js, ui/button.js
export default function button(context) {
  const { bau, css } = context;
  const { button } = bau.tags;
  // No theme here: the variables
  const className = css`
    background: var(--bg);
    color: var(--fg);
  `;

  function Button(props, ...children) {
    return button({ ...props, class: className }, ...children);
  }

  return { Button };
}
```

```js
// Bau.js, ui/themeSwitch.js
import button from "./button";

export default function themeSwitch(context) {
  const { Button } = button(context);

  function ThemeSwitch({ theme }) {
    const toggle = () => (theme.val = theme.val == "dark" ? "light" : "dark");
    return Button({ onclick: toggle }, "Toggle theme");
  }

  return { ThemeSwitch };
}
```

```js
// Bau.js, ui/app.js
import button from "./button";
import themeSwitch from "./themeSwitch";

export default function app(context) {
  const { bau } = context;
  const { div, section } = bau.tags;
  const { Button } = button(context);
  const { ThemeSwitch } = themeSwitch(context);
  const theme = bau.state("light");

  function App() {
    // The attribute follows the state; the CSS variables follow the attribute
    return div(
      { "data-theme": theme },
      ThemeSwitch({ theme }),
      // A subtree with another theme
      section({ "data-theme": "dark" }, Button({}, "Always dark")),
    );
  }

  return { App };
}
```

- `ThemeContext` is CSS variables. When the theme changes, only the attribute of the root is
  updated; no component renders again, the browser repaints.
- The theme state is in the app, given to the switch as a prop. Shared by more components, it goes
  to a store.
- A nested Provider of the theme is `data-theme="dark"` on the element of the subtree.
- Another value for a subtree, not a theme, is a prop, or a factory option: `button(context, {
  variant: "outline" })`.
