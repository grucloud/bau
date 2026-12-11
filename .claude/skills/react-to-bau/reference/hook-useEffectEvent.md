# useEffectEvent

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

An effect reads a value it should not depend on: reading it makes it a dependency, and the effect
runs again each time it changes. React 19.2's `useEffectEvent` gives the effect a function that
reads the latest values without being a dependency: the effect runs again only for what it is
about.

Used to:

- log a visit when the page changes, with the latest cart, not again when the cart changes;
- show a notification in the current theme when a chat connects, without reconnecting when the
  theme changes;
- call the latest `onChange` given by the parent from an interval or a listener, without
  restarting it.

## React and Bau.js

A Bau.js function reading states runs again when they change only when it is a reactive function or
a `bau.derive`. A handler, a listener or a timer reads the latest values and subscribes to nothing.
So the code runs where the change happens: here the visit is logged by the handler that changes
the page.

```jsx
// React
import { useEffect, useEffectEvent, useState } from "react";
import logVisit from "./logVisit";

export default function Shop() {
  const [page, setPage] = useState("home");
  const [items, setItems] = useState(0);

  // Reads the latest items, without being a dependency
  const onVisit = useEffectEvent((visited) => logVisit(visited, items));
  useEffect(() => {
    onVisit(page);
  }, [page]);

  const next = page == "home" ? "cart" : "home";
  return (
    <div>
      <button onClick={() => setPage(next)}>Go to {next}</button>
      <button onClick={() => setItems(items + 1)}>Add an item ({items})</button>
    </div>
  );
}
```

```js
// Bau.js, ui/shop.js
import logVisit from "./logVisit";

export default function shop(context) {
  const { bau } = context;
  const { div, button } = bau.tags;
  const page = bau.state("home");
  const items = bau.state(0);

  // A handler subscribes to nothing: items.val is the latest value
  const goTo = (visited) => {
    page.val = visited;
    logVisit(visited, items.val);
  };
  const next = () => (page.val == "home" ? "cart" : "home");

  function Shop() {
    return div(
      // The first visit, when the page is shown
      { bauMounted: () => logVisit(page.val, items.val) },
      button({ onclick: () => goTo(next()) }, "Go to ", next),
      button({ onclick: () => items.val++ }, "Add an item (", items, ")"),
    );
  }

  return { Shop };
}
```

- `useEffect(..., [page])` is the handler that changes `page`: the visit is logged there, once per
  change.
- `useEffectEvent` is not needed: `items.val` read in a handler is not a dependency of anything.
- A `bau.derive(() => logVisit(page.val, items.val))` would log again on each new item: a derive
  depends on every state it reads.
