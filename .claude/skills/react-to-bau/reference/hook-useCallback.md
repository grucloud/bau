# useCallback

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

React calls the component again on each render: every function created in it is a new one. A
memoized child given a new function renders again; an effect depending on a function runs again.
`useCallback` keeps the same function until its dependencies change.

Used to:

- a handler given to a memoized child, like the rows of a long list;
- a function in the dependency list of an effect, or returned by a custom hook;
- a debounced or throttled function, which must stay the same to keep its timer.

## React and Bau.js

The same function between renders, so that a memoized child does not render again. React calls
the component again on each change, creating its functions again; `useCallback` keeps the same one,
and `memo` skips a child whose props did not change. In Bau.js, the component function runs once:
its functions are created once, and a child is never called again. No `useCallback`, no `memo`.

```jsx
// React
import { memo, useCallback, useState } from "react";

const AddButton = memo(function AddButton({ onAdd }) {
  return <button onClick={onAdd}>Add</button>;
});

export default function Counter() {
  const [count, setCount] = useState(0);
  // The same function on each render: AddButton does not render again
  const add = useCallback(() => setCount((count) => count + 1), []);

  return (
    <div>
      <p>{count}</p>
      <AddButton onAdd={add} />
    </div>
  );
}
```

```js
// Bau.js, ui/addButton.js
export default function addButton(context) {
  const { bau } = context;
  const { button } = bau.tags;

  // No memo: called once, when the parent creates it
  function AddButton({ onAdd }) {
    return button({ onclick: onAdd }, "Add");
  }

  return { AddButton };
}
```

```js
// Bau.js, ui/counter.js
import addButton from "./addButton";

export default function counter(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const { AddButton } = addButton(context);
  const count = bau.state(0);

  // A plain function, created once with the factory
  const add = () => count.val++;

  function Counter() {
    return div(p(count), AddButton({ onAdd: add }));
  }

  return { Counter };
}
```

- `useCallback(fn, [])` is a plain function in the factory. When `count` changes, only the text of
  `p(count)` is updated: `Counter` and `AddButton` are not called again.
- No dependency list, no stale value: the function reads `count.val` when it is called, so
  `setCount((count) => count + 1)` is `count.val++`.
- A function kept to remove a listener, `removeEventListener(type, handler)`, is the same: created
  once, it is the same function when added and removed.
- A `useCallback` given to a `useEffect` dependency list: there is no list in Bau.js, see
  [hook-useEffect.md](hook-useEffect.md).
