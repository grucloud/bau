# State

useState, useReducer, useMemo, useCallback, memo, and Context. Part of the [React to Bau.js
skill](../SKILL.md).

## useState and useReducer

```jsx
// React
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((count) => count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

```js
// Bau.js, ui/counter.js
export default function counter(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const count = bau.state(0);

  return function Counter() {
    return button(
      { onclick: () => count.val++ },
      () => `Clicked ${count.val} times`,
    );
  };
}
```

- Objects and arrays in a state are proxies: `todos.val.push(todo)`, `todo.done = true` and
  `todos.val[2] = other` update the DOM, with no copy. Replacing the value works too: `todos.val =
  [...]`.
- A state used by one component is created in its factory function. A state shared by several
  components goes to a store.
- `useReducer`: a store with the states and a function per action, `addTodo`, `removeTodo`.

## useMemo, useCallback, memo

```jsx
// React
import { useMemo, useState } from "react";

const initialTodos = [
  { id: 1, title: "Write", done: true },
  { id: 2, title: "Test", done: false },
];

export default function Todos() {
  const [todos] = useState(initialTodos);
  const [showDone, setShowDone] = useState(true);
  const visible = useMemo(
    () => todos.filter((todo) => showDone || !todo.done),
    [todos, showDone],
  );

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={showDone}
          onChange={(event) => setShowDone(event.target.checked)}
        />
        Show done
      </label>
      <ul>
        {visible.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
```

```js
// Bau.js, ui/todos.js
export default function todos(context) {
  const { bau } = context;
  const { div, label, input, ul, li } = bau.tags;
  const todoList = bau.state([
    { id: 1, title: "Write", done: true },
    { id: 2, title: "Test", done: false },
  ]);
  const showDone = bau.state(true);
  // Computed again when a state it reads changes
  const visible = bau.derive(() =>
    todoList.val.filter((todo) => showDone.val || !todo.done),
  );

  return function Todos() {
    return div(
      label(
        input({
          type: "checkbox",
          checked: showDone,
          onchange: (event) => (showDone.val = event.target.checked),
        }),
        "Show done",
      ),
      () => ul(visible.val.map((todo) => li(todo.title))),
    );
  };
}
```

`useMemo` keeps a value computed from others between renders: React calls the component again on
each change, and `useMemo` avoids computing the value again when its dependencies did not change.
`bau.derive` is a state computed from other states:

- **No dependency list.** The states read while it computes are its dependencies, recorded on each
  run, `todoList` and `showDone` here. A `push` or a property set on an item of a state array counts
  as a change.
- **Computed once, then on change.** It runs when it is created, and again when one of its states
  changes. Read without a change, it gives the same value without computing it again.
- **Up to date at once.** After `showDone.val = false`, `visible.val` is already the new list; the
  DOM showing it is updated once the code that changed `showDone` returns, before the next paint.
- **Read like a state.** `visible.val`, inside a reactive function to render it, `() =>
  ul(visible.val.map(...))`, or passed to a child as a state. It is read-only: do not set
  `visible.val`, and do not set, inside it, a state it reads.
- **In the factory, not in the component function.** A derive is never unsubscribed: created in the
  component function, there would be one more for each element created.

A value used once, cheap to compute, needs no derive: compute it in the reactive function, `() =>
ul(todoList.val.filter((todo) => !todo.done).map((todo) => li(todo.title)))`. A derive is for a
value read in several places, or expensive. See [Derive](../../../../doc/BauDerive.md).

`useCallback` and `React.memo` exist to avoid re-rendering a component: in Bau.js, handlers are
created once with the element.

## Context

React's `createContext` and `useContext` pass values down the tree. In Bau.js, the factory pattern
replaces them: the context, `{ bau, css, config, stores, navigate }`, is given to every component
factory, which gives it to the factories of its sub-components, and destructures what it needs.
There is no Provider and no `useContext`. What a React context holds goes in the context object,
depending on what it is: data goes to a store; a theme goes to CSS.

### A context of data: a store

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

// ui/toolbar.js
export default function toolbar(context) {
  const { bau, stores } = context;
  const { div, span, button } = bau.tags;
  const { user } = stores.user;

  return function Toolbar() {
    return div(
      span(() => `Hello ${user.val.name}`),
      button({ onclick: () => (user.val = { name: "Grace" }) }, "Switch user")
    );
  };
}
```

- `UserContext.Provider` is the store, created once in `main.js`; `useContext(UserContext)` is
  `stores.user`, destructured in the factory.
- `setUser` is setting the state: `user.val = { name: "Grace" }`, or `user.val.name = "Grace"`. Only
  the text reading `user.val.name` is updated, not every component under the Provider.

### A theme context: CSS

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

The theme is not given to the components. A `data-theme` attribute on `<html>` switches CSS
variables, which the components use; this is how bau-ui's `themeSwitch` and global style work. A
subtree with another theme, a nested Provider in React, gets the attribute; the cascade does the
rest:

```css
/* Bau.js, style.css */
:root {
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
  // No theme here: the variables
  const className = css`
    background: var(--bg);
    color: var(--fg);
  `;

  return function Button(props, ...children) {
    return bau.tags.button({ ...props, class: className }, ...children);
  };
}

// ui/themeSwitch.js
import button from "./button";

export default function themeSwitch(context) {
  const { window } = context;
  const Button = button(context);
  const toggle = () => {
    const root = window.document.documentElement;
    root.dataset.theme = root.dataset.theme == "dark" ? "light" : "dark";
  };

  return function ThemeSwitch() {
    return Button({ onclick: toggle }, "Toggle theme");
  };
}

// ui/app.js
import button from "./button";
import themeSwitch from "./themeSwitch";

export default function app(context) {
  const { bau } = context;
  const { div, section } = bau.tags;
  const Button = button(context);
  const ThemeSwitch = themeSwitch(context);

  return function App() {
    return div(
      ThemeSwitch(),
      // A subtree with another theme
      section({ "data-theme": "dark" }, Button({}, "Always dark"))
    );
  };
}
```

- `ThemeContext` is CSS variables; no component reads the theme, none renders again when it changes:
  the browser repaints.
- A nested Provider of the theme is `data-theme="dark"` on the element of the subtree.
- Another value for a subtree, not a theme, is a prop, or a factory option: `button(context, {
  variant: "outline" })`.
