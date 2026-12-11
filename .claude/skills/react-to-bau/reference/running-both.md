# Running React and Bau.js together

Part of the [React to Bau.js skill](../SKILL.md).


During the migration, React and Bau.js run on the same page.

A React island in a Bau.js page:

```js
// Bau.js, ui/reactIsland.js
import { createElement } from "react";
import { createRoot } from "react-dom/client";

// A React component in a Bau.js page
export default function reactIsland(context) {
  const { bau } = context;
  const { div } = bau.tags;

  function ReactIsland({ Component, props }) {
    let root;
    return div({
      bauMounted: ({ element }) => {
        root = createRoot(element);
        root.render(createElement(Component, props));
      },
      bauUnmounted: () => root.unmount(),
    });
  }

  return { ReactIsland };
}
```

A Bau.js component in a React page:

```jsx
// React
import { useEffect, useRef } from "react";

// A Bau.js component in a React page: render returns its element
export default function BauIsland({ render }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.replaceChildren(render());
    return () => ref.current?.replaceChildren();
  }, []);
  return <div ref={ref} />;
}
```

Shared data: React reads a Bau.js state with `useSyncExternalStore`, and writes it by setting
`.val`. One `bau.derive` per state notifies React's listeners; a derive is never unsubscribed, so it
is not created per listener:

```js
// Bau.js, stores/counterStore.js
export default function counterStore({ bau }) {
  const count = bau.state(0);
  // One derive for the store, that notifies the React components
  const listeners = new Set();
  bau.derive(() => {
    count.val;
    listeners.forEach((listener) => listener());
  });
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  return { count, subscribe };
}

// ui/counter.js
export default function counter(context) {
  const { bau, stores } = context;
  const { button } = bau.tags;
  const { count } = stores.counter;

  function Counter() {
    return button({ onclick: () => count.val++ }, () => `Bau.js: ${count.val}`);
  }

  return { Counter };
}
```

```jsx
// React
import { useSyncExternalStore } from "react";

// counter: the store of the context, context.stores.counter
export default function Counter({ counter }) {
  const count = useSyncExternalStore(
    counter.subscribe,
    () => counter.count.val,
  );
  return <button onClick={() => counter.count.val++}>React: {count}</button>;
}
```

To pass changing props from React to a Bau.js island, put them in a state set in a `useEffect`.
