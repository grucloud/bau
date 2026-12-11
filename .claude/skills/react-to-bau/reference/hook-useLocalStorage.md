# useLocalStorage

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md), custom
hooks: [custom-hooks.md](custom-hooks.md).

## The problem

Some choices of the user must survive a reload: the theme, the language, a draft, the columns of a
table. `useLocalStorage`, a custom hook found in most apps, is a `useState` read from
`localStorage` on the first render and written back on each change.

Used to:

- keep the theme, the language, a collapsed sidebar;
- keep a draft of a form while the user types;
- keep the filters, the sort or the page size of a list;
- remember that a message was dismissed.

## React and Bau.js

React runs the hook on every render: `useState` with a lazy initial value reads the storage once,
and a `useEffect` writes it after each change. In Bau.js, a function creates the state once, from
the storage, and a `bau.derive` writes it each time it changes. The derive runs as long as the
page: create the state in a factory, a store or at module level, not in a component function.

```jsx
// React, hooks/useLocalStorage.js
import { useEffect, useState } from "react";

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved == null ? initial : JSON.parse(saved);
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}
```

```jsx
// React, Settings.jsx
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function Settings() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  return (
    <button onClick={() => setTheme(theme == "light" ? "dark" : "light")}>
      Theme: {theme}
    </button>
  );
}
```

```js
// Bau.js, utils/persistedState.js
// A state read from localStorage, saved each time it changes
export const persistedState = ({ bau, window }, { key, initial }) => {
  const saved = window.localStorage.getItem(key);
  const value = bau.state(saved == null ? initial : JSON.parse(saved));
  bau.derive(() => {
    window.localStorage.setItem(key, JSON.stringify(value.val));
  });
  return value;
};
```

```js
// Bau.js, ui/settings.js
import { persistedState } from "../utils/persistedState.js";

export default function settings(context) {
  const { bau } = context;
  const { button } = bau.tags;
  // In the factory: it holds a derive
  const theme = persistedState(context, { key: "theme", initial: "light" });

  function Settings() {
    return button(
      {
        onclick: () => (theme.val = theme.val == "light" ? "dark" : "light"),
      },
      "Theme: ",
      theme,
    );
  }

  return { Settings };
}
```

- `[value, setValue]` is one state: read `theme.val`, write `theme.val = "dark"`.
- A value used by several components goes in a store: `context.stores.settings.theme`, made with
  `persistedState`.
- Other tabs: listen to the `storage` event of `window` and set the state from `event.newValue`
  when `event.key` matches.
- Storage can throw, when it is full or disabled: wrap `setItem` in a `try` if the value is large.
