# useEffect

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Rendering must stay pure: it computes what to show, nothing else. Some code has to act outside: call
the network, start a timer, listen to the browser, change something React does not manage.
`useEffect` runs it after the render, again when its dependencies change, and cleans it up.

Used to:

- fetch data when a page opens or an id changes;
- listen to an event, `resize`, `keydown`, a WebSocket, and stop listening on unmount;
- start and stop a timer, an interval, an animation;
- keep something outside React in sync: the page title, `localStorage`, a chart or map library;
- send an analytics event when a page is shown.

## React and Bau.js

Code run after a render, when one of its dependencies changed. Bau.js has no render to run code
after: the component function runs once, and only what reads a state is updated. A `useEffect` does
one of four things; each has its own way.

## Run code when a state changes

`bau.derive`: here, the title of the page follows a count.

```jsx
// React
import { useEffect, useState } from "react";

export default function TitleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Click</button>;
}
```

```js
// Bau.js, ui/titleCounter.js
export default function titleCounter(context) {
  const { bau, window } = context;
  const { button } = bau.tags;
  const count = bau.state(0);

  // Runs now, then each time count changes
  bau.derive(() => {
    window.document.title = `Clicked ${count.val} times`;
  });

  return function TitleCounter() {
    return button({ onclick: () => count.val++ }, "Click");
  };
}
```

- No dependency list: a derive runs when it is created, then each time a state it reads changes.
- A derive is never unsubscribed: create it in the factory, which runs once, not in the component
  function, which runs for each element created.
- To see a state change while debugging: `bau.derive(() => console.log("count", count.val))`.

## Update the DOM from a state

Not an effect: a reactive prop or child. It is cleaned up with its element.

```jsx
// React
import { useEffect, useRef, useState } from "react";

function Item({ label, selected }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.classList.toggle("selected", selected);
  }, [selected]);
  return <li ref={ref}>{label}</li>;
}

export default function App() {
  const [selected, setSelected] = useState(false);
  return (
    <ul>
      <Item label="Item" selected={selected} />
      <button onClick={() => setSelected(!selected)}>Select</button>
    </ul>
  );
}
```

```js
// Bau.js, ui/item.js
export default function item(context) {
  const { bau } = context;
  const { li } = bau.tags;

  // A reactive prop: no effect, no ref
  return function Item({ label, selected }) {
    return li({ class: () => (selected.val ? "selected" : "") }, label);
  };
}
```

```js
// Bau.js, ui/app.js
import item from "./item";

export default function app(context) {
  const { bau } = context;
  const { ul, button } = bau.tags;
  const Item = item(context);
  const selected = bau.state(false);

  return function App() {
    return ul(
      Item({ label: "Item", selected }),
      button({ onclick: () => (selected.val = !selected.val) }, "Select"),
    );
  };
}
```

## Subscribe on mount, clean up on unmount

A listener, a timer, a socket: `bauMounted` and `bauUnmounted` on the element. See
[Lifecycle](../../bau/reference/lifecycle.md).

```jsx
// React
import { useEffect, useState } from "react";

export default function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return <time>{now.toLocaleTimeString()}</time>;
}
```

```js
// Bau.js, ui/clock.js
export default function clock(context) {
  const { bau } = context;
  const { time } = bau.tags;
  const now = bau.state(new Date());

  return function Clock() {
    let interval;
    return time(
      {
        bauMounted: () =>
          (interval = setInterval(() => (now.val = new Date()), 1000)),
        bauUnmounted: () => clearInterval(interval),
      },
      () => now.val.toLocaleTimeString(),
    );
  };
}
```

## Fetch data

Call the fetch where the page is created, and set states. The states are in the factory: they are
reset first, or the page of another user would show the previous one while loading.

```jsx
// React
import { useEffect, useState } from "react";

export default function PageUser({ id }) {
  const [user, setUser] = useState();
  const [error, setError] = useState();

  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then((response) => response.json())
      .then(setUser)
      .catch((e) => setError(e.message));
  }, [id]);

  return error ? (
    <p role="alert">{error}</p>
  ) : user ? (
    <p>{user.name}</p>
  ) : (
    <p>Loading…</p>
  );
}
```

```js
// Bau.js, ui/pageUser.js
export default function pageUser(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const user = bau.state(undefined);
  const error = bau.state(undefined);

  return function PageUser({ id }) {
    user.val = undefined;
    error.val = undefined;
    fetch(`/api/users/${id}`)
      .then((response) => response.json())
      .then((value) => (user.val = value))
      .catch((e) => (error.val = e.message));

    return div(() =>
      error.val
        ? p({ role: "alert" }, error.val)
        : user.val
          ? p(user.val.name)
          : p("Loading…"),
    );
  };
}
```

A cache like React Query's is a store: a state per key, filled on first use.
