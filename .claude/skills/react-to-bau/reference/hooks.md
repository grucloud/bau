# The main hooks

The ten hooks found in most React apps, each with a React example. Their Bau.js way is being written
one by one; until then, the linked section gives it. Part of the [React to Bau.js
skill](../SKILL.md).

## useState

A value that changes, and renders the component again when it does.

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

Bau.js: to convert. Until then, see [state.md](state.md#usestate-and-usereducer).

## useEffect

Code run after a render, when one of its dependencies changed: here, the title of the page.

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

Bau.js: to convert. Until then, see [effects.md](effects.md#useeffect).

## useContext

A value given by a Provider to all the components below it.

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

Bau.js: to convert. Until then, see [state.md](state.md#context).

## useRef

A reference to an element, or a value kept between renders without rendering again.

```jsx
// React
import { useRef } from "react";

export default function SearchBox() {
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}
```

Bau.js: to convert. Until then, see [effects.md](effects.md#useref).

## useReducer

A state changed by actions, through a reducer function.

```jsx
// React
import { useReducer } from "react";

function reducer(todos, action) {
  switch (action.type) {
    case "add":
      return [...todos, { id: todos.length + 1, title: action.title }];
    case "remove":
      return todos.filter((todo) => todo.id !== action.id);
    default:
      return todos;
  }
}

export default function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <div>
      <button onClick={() => dispatch({ type: "add", title: "New todo" })}>
        Add
      </button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => dispatch({ type: "remove", id: todo.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

Bau.js: to convert. Until then, see [state.md](state.md#usestate-and-usereducer).

## useMemo

A value computed from others, kept between renders until they change.

```jsx
// React
import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Keyboard", price: 50 },
  { id: 2, name: "Mouse", price: 20 },
];

export default function Cart() {
  const [quantity, setQuantity] = useState(1);
  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price, 0) * quantity,
    [quantity],
  );

  return (
    <div>
      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(event) => setQuantity(Number(event.target.value))}
      />
      <p>Total: {total} €</p>
    </div>
  );
}
```

Bau.js: to convert. Until then, see [state.md](state.md#usememo-usecallback-memo).

## useCallback

The same function between renders, so that a memoized child does not render again.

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

Bau.js: to convert. Until then, see [state.md](state.md#usememo-usecallback-memo).

## useLayoutEffect

Code run after the DOM is updated, before the paint: to measure an element.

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

Bau.js: to convert. Until then, see [effects.md](effects.md#uselayouteffect).

## useId

A unique id, stable between renders: to link a label to its input.

```jsx
// React
import { useId } from "react";

function Field({ label }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}

export default function Form() {
  return (
    <form>
      <Field label="Name" />
      <Field label="Email" />
    </form>
  );
}
```

Bau.js: to convert. Until then: a counter in the factory, ``const id = `field-${++lastId}` ``.

## useSyncExternalStore

A value from outside React that can change: here, the online status.

```jsx
// React
import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export default function StatusBar() {
  const isOnline = useSyncExternalStore(subscribe, () => navigator.onLine);
  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}
```

Bau.js: to convert. Until then, see [external-stores.md](external-stores.md#usesyncexternalstore).
