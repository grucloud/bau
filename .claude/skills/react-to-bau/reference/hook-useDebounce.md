# useDebounce

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md), custom
hooks: [custom-hooks.md](custom-hooks.md).

## The problem

A value that changes on each key stroke should not start a request on each key stroke.
`useDebounce`, a custom hook, gives a copy of a value that follows it once it has stopped changing
for a while.

Used to:

- search as the user types, one request after a pause;
- validate a field, check that a user name is free;
- save a draft after the user stops typing;
- follow a value that changes often: a resize, a slider.

## React and Bau.js

React sets a timer in a `useEffect` each time the value changes, and clears the previous one in the
cleanup. In Bau.js, a `bau.derive` reads the source state, clears the timer and sets a new one that
writes the debounced state. Create it in a factory or a store: a derive lives as long as the page.

```jsx
// React, hooks/useDebounce.js
import { useEffect, useState } from "react";

export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
```

```jsx
// React, Search.jsx
import { useState } from "react";
import { useDebounce } from "./hooks/useDebounce";

export default function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  return (
    <div>
      <input
        type="search"
        aria-label="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p>Searching for: {debouncedQuery}</p>
    </div>
  );
}
```

```js
// Bau.js, utils/debouncedState.js
// A state that takes the value of source once it stops changing for delay ms
export const debouncedState = ({ bau }, { source, delay }) => {
  const debounced = bau.state(source.val);
  let timer;
  bau.derive(() => {
    const value = source.val;
    clearTimeout(timer);
    timer = setTimeout(() => (debounced.val = value), delay);
  });
  return debounced;
};
```

```js
// Bau.js, ui/search.js
import { debouncedState } from "../utils/debouncedState.js";

export default function search(context) {
  const { bau } = context;
  const { div, input, p } = bau.tags;
  const query = bau.state("");
  // In the factory: it holds a derive
  const debouncedQuery = debouncedState(context, { source: query, delay: 300 });

  function Search() {
    return div(
      input({
        type: "search",
        "aria-label": "Search",
        oninput: (event) => (query.val = event.target.value),
      }),
      p("Searching for: ", debouncedQuery),
    );
  }

  return { Search };
}
```

- The timer is set inside the derive, so the write of `debounced.val` is not read by it: the derive
  depends on `source` only.
- To fetch the results, derive from `debouncedQuery`: `bau.derive(() => load(debouncedQuery.val))`,
  with `load` as in [hook-useFetch.md](hook-useFetch.md).
- Without a state: the handler debounces itself. `oninput` clears the timer and sets a new one that
  runs the search.
