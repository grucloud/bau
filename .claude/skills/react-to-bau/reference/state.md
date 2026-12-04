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
    return button({ onclick: () => count.val++ }, "Clicked ", count, " times");
  };
}
```

- Objects and arrays in a state are proxies: `todos.val.push(todo)`, `todo.done = true` and
  `todos.val[2] = other` update the DOM, with no copy. Replacing the value works too: `todos.val =
  [...]`.
- A state used by one component is created in its factory function. A state shared by several
  components goes to a store.
- `useReducer`: a function per action, in the factory or in a store; see
  [hook-useReducer.md](hook-useReducer.md).

## useMemo, useCallback, memo

`useMemo` is `bau.derive`, a state computed from other states: see
[hook-useMemo.md](hook-useMemo.md).

`useCallback` and `React.memo` exist to avoid re-rendering a component: in Bau.js, a component is
not called again, its functions are created once. See [hook-useCallback.md](hook-useCallback.md).

## Context

React's `createContext` and `useContext` are replaced by the context given to every factory: a
value set once goes on the context, data that changes to a store, a theme to CSS. See
[hook-useContext.md](hook-useContext.md).
