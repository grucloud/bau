# useMemo

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

React calls the component again on each render: every value computed in it is computed again, and
every object or array is a new one. A slow computation slows every render; a new object given to a
memoized child, or to a dependency list, makes it run again for nothing.

Used to:

- filter, sort or group a long list;
- compute a total, statistics, a lookup map from data;
- keep the same object or array for a memoized child or for the dependencies of an effect.

## React and Bau.js

A value computed from others, kept between renders until they change. React calls the component
again on each change, and `useMemo` avoids computing the value again when its dependencies did not
change. In Bau.js, the component is not called again: `bau.derive` is a state computed from other
states, computed again only when they change.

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

```js
// Bau.js, ui/cart.js
const products = [
  { id: 1, name: "Keyboard", price: 50 },
  { id: 2, name: "Mouse", price: 20 },
];

export default function cart(context) {
  const { bau } = context;
  const { div, input, p } = bau.tags;
  const quantity = bau.state(1);
  // Computed now, then again when quantity changes
  const total = bau.derive(
    () =>
      products.reduce((sum, product) => sum + product.price, 0) * quantity.val,
  );

  function Cart() {
    return div(
      input({
        type: "number",
        min: "1",
        value: quantity,
        oninput: (event) => (quantity.val = Number(event.target.value)),
      }),
      p("Total: ", total, " €"),
    );
  }

  return { Cart };
}
```

- **No dependency list.** The states read while it computes are its dependencies, recorded on each
  run: `quantity` here. A `push` or a property set on an item of a state array counts as a change.
- **Computed once, then on change.** It runs when it is created, and again when one of its states
  changes. Read without a change, it gives the same value without computing it again.
- **Up to date at once.** After `quantity.val = 2`, `total.val` is already the new total; the DOM
  showing it is updated once the code that changed `quantity` returns, before the next paint.
- **Read like a state.** Given as a child, `p("Total: ", total, " €")`, it updates its text. Read
  `total.val` in a reactive function to compute from it, ``() => (total.val > 100 ? "Free
  delivery" : "")``, or pass it to a child as a state. It is read-only: do not set `total.val`, and
  do not set, inside it, a state it reads.
- **In the factory, not in the component function.** A derive is never unsubscribed: created in the
  component function, there would be one more for each element created.

## A list filtered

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

  function Todos() {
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
  }

  return { Todos };
}
```

`visible` is computed again when `showDone` changes, or when the list or one of its items does: a
`push`, or a property set on a todo.

A value used once, cheap to compute, needs no derive: compute it in the reactive function, `() =>
ul(todoList.val.filter((todo) => !todo.done).map((todo) => li(todo.title)))`. A derive is for a
value read in several places, or expensive. See [Derive](../../bau/reference/derive.md).
