# Effects and refs

useEffect, useLayoutEffect and useRef. Part of the [React to Bau.js skill](../SKILL.md).

## useEffect

A `useEffect` does one of four things; each has its own way:

- **Run code when a state changes**: `bau.derive`. It runs when it is created, then each time a
  state it reads changes: no dependency list. A derive is never unsubscribed: create it in the
  factory, not in the component function, which runs for each element created.

```jsx
// React
import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count", count);
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
  );
}
```

```js
// Bau.js, ui/counter.js
export default function counter(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const count = bau.state(0);

  // Runs now, then each time count changes
  bau.derive(() => {
    console.log("count", count.val);
  });

  return function Counter() {
    return button(
      { onclick: () => count.val++ },
      () => `Clicked ${count.val} times`,
    );
  };
}
```

- **Update the DOM from a state**: not an effect, a reactive prop or child. It is cleaned up with
  its element.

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

// ui/app.js
import item from "./item";

export default function app(context) {
  const { bau } = context;
  const { ul, button } = bau.tags;
  const Item = item(context);
  const selected = bau.state(false);

  return function App() {
    return ul(
      Item({ label: "Item", selected }),
      button({ onclick: () => (selected.val = !selected.val) }, "Select")
    );
  };
}
```

- **Subscribe on mount, clean up on unmount** (a listener, a timer, a socket): `bauMounted` and
  `bauUnmounted` on the element. See [Lifecycle](../../../../doc/BauLifecycle.md).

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

- **Fetch data**: call the fetch where the page is created, and set states:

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

### useLayoutEffect

`useLayoutEffect` runs once React has updated the DOM, before the browser paints: to measure an
element and render from its size, without showing the first render for a frame. `bauMounted` is
called at the same moment: in the frame the element is added to the document, before the paint. A
state set there is applied before the paint too.

```jsx
// React
import { useLayoutEffect, useRef, useState } from "react";

export default function Measure() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    setWidth(ref.current.getBoundingClientRect().width);
  }, []);

  return (
    <div ref={ref} style={{ width: 200 }}>
      Width: {width}px
    </div>
  );
}
```

```js
// Bau.js, ui/measure.js
export default function measure(context) {
  const { bau } = context;
  const { div } = bau.tags;
  const width = bau.state(0);

  return function Measure() {
    return div(
      {
        style: "width: 200px",
        // The element is in the document, its size known; not painted yet
        bauMounted: ({ element }) =>
          (width.val = element.getBoundingClientRect().width),
      },
      () => `Width: ${width.val}px`,
    );
  };
}
```

## useRef

- **To an element**: a component does not keep its own element. A handler uses
  `event.currentTarget`, its `form`, its `closest("dialog")`. To act on mount: `bauMounted: ({
  element }) => element.focus()`, or `autofocus`. A parent may keep the element of a child it
  created, to call its API: `dialogEl.showModal()`.
- **For a value that is not rendered** (a timer id, the previous value): a `let` in the factory or
  render function.

`forwardRef` and `useImperativeHandle`: the parent holds the element it created, or the factory
returns the functions that drive the component, like a toaster returning `{ showToast, hideToast }`.
