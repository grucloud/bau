# useState

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A component has to show data that changes after it is first shown: what the user typed, a count, a
menu open or closed, data loaded from a server. The screen must follow the data; a plain variable is
lost on the next render, and changing it does not update the screen.

Used to:

- keep the value of a field, a checkbox, a selected option;
- open and close a menu, a dialog, an accordion; select a tab;
- count clicks, items, steps of a wizard;
- hold data loaded from a server, with its loading and error flags.

## React and Bau.js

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

```js
// Bau.js, ui/counter.js
export default function counter(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const count = bau.state(0);

  function Counter() {
    return button({ onclick: () => count.val++ }, "Clicked ", count, " times");
  }

  return { Counter };
}
```

- `useState(0)` is `bau.state(0)`, created in the factory: the factory runs once, the state lives as
  long as the component.
- `count` is read and written with `count.val`; `setCount` is an assignment, `count.val = 1`. The
  value is changed at once: the next line reads the new one, there is no stale value to work
  around, so `setCount((count) => count + 1)` is `count.val++`.
- The component is not called again: only what reads the state is updated. Give the state itself
  as a child, `"Clicked ", count, " times"`: only its text is updated. Or as a prop,
  `input({ value: count })`. To compute from it, read it in a function:
  ``() => (count.val > 1 ? `${count.val} clicks` : "One click")``. A `count.val` read once,
  outside a function, is not updated.
- `useState(() => compute())`, computed on the first render only, is `bau.state(compute())` in the
  factory, which runs once.
- Two independent counters: call the factory twice, `counter(context)`. The components made by one
  factory share its states.

## Objects and arrays

React replaces an object or an array with a copy, so that it sees the change. In Bau.js, a state
holding an object or an array is a proxy: change it in place, the elements that read it are
updated.

```jsx
// React
import { useState } from "react";

export default function Todos() {
  const [todos, setTodos] = useState([]);

  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const title = form.elements.title.value;
    setTodos((todos) => [...todos, { id: Date.now(), title, done: false }]);
    form.reset();
  };

  const toggle = (id) =>
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id == id ? { ...todo, done: !todo.done } : todo,
      ),
    );

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input name="title" />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
              />
              {todo.title}
            </label>
          </li>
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
  const { div, form, input, button, ul, li, label } = bau.tags;
  const todos = bau.state([]);

  const onsubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const title = form.elements.title.value;
    todos.val.push({ id: Date.now(), title, done: false });
    form.reset();
  };

  function Todos() {
    return div(
      form({ onsubmit }, input({ name: "title" }), button("Add")),
      () =>
        ul(
          todos.val.map((todo) =>
            li(
              label(
                input({
                  type: "checkbox",
                  checked: todo.done,
                  onchange: () => (todo.done = !todo.done),
                }),
                todo.title,
              ),
            ),
          ),
        ),
    );
  }

  return { Todos };
}
```

- `setTodos([...todos, todo])` is `todos.val.push(todo)`, and the copy of a changed item is
  `todo.done = !todo.done`. Replacing the whole value works too: `todos.val = []`.
- The changes made by a handler are applied together, once it returns, before the next paint.
- An object read from a state is a proxy, not the object pushed: compare items by id, not with
  `==`.
- The list is rendered again when it changes. For a long list, `bau.loop(todos, ul(), renderItem)`
  updates only the rows concerned: see [rendering.md](rendering.md).
- A state shared by several components goes to a store: see
  [hook-useContext.md](hook-useContext.md#a-value-that-changes-a-store).
