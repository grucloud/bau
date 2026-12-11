# Rendering

Conditional rendering, lists and keys, events and forms. Part of the [React to Bau.js
skill](../SKILL.md).

## Conditional rendering

```jsx
// React
import { useState } from "react";

function Profile({ user }) {
  return <p>Hello {user.name}</p>;
}

function Login({ onLogin }) {
  return <button onClick={onLogin}>Log in</button>;
}

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <div>
      {user ? (
        <Profile user={user} />
      ) : (
        <Login onLogin={() => setUser({ name: "Ada" })} />
      )}
    </div>
  );
}
```

```js
// Bau.js, ui/app.js
export default function app(context) {
  const { bau } = context;
  const { div, p, button } = bau.tags;
  const user = bau.state(null);

  function Profile({ user }) {
    return p(`Hello ${user.name}`);
  }

  function Login({ onLogin }) {
    return button({ onclick: onLogin }, "Log in");
  }

  function App() {
    return div(() =>
      user.val
        ? Profile({ user: user.val })
        : Login({ onLogin: () => (user.val = { name: "Ada" }) }),
    );
  }

  return { App };
}
```

The function runs again when `user` changes. It returns an element, an array or text; returning
`div()` for nothing keeps the markup explicit. See [Conditional
rendering](../../bau/reference/conditional-rendering.md).

## Lists and keys

```jsx
// React
import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, title: "Todo 1" }]);
  const add = () =>
    setTodos([
      ...todos,
      { id: todos.length + 1, title: `Todo ${todos.length + 1}` },
    ]);

  return (
    <div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
      <button onClick={add}>Add</button>
    </div>
  );
}
```

```js
// Bau.js, ui/todoList.js
export default function todoList(context) {
  const { bau } = context;
  const { div, ul, li, button } = bau.tags;
  const todos = bau.state([{ id: 1, title: "Todo 1" }]);
  let lastId = 1;
  const add = () => {
    lastId++;
    todos.val.push({ id: lastId, title: `Todo ${lastId}` });
  };

  function TodoList() {
    return div(
      // push, splice, sort... update only the elements concerned
      bau.loop(todos, ul(), (todo) => li(todo.title), {
        key: (todo) => todo.id,
      }),
      button({ onclick: add }, "Add"),
    );
  }

  return { TodoList };
}
```

- Without `key`, the item object is its key: a new object is a new element.
- An item whose properties change is rendered again; give the element a `bauUpdate(element, item)`
  to update it in place instead.
- A small list can stay a `.map` in a reactive function: `() => ul(todos.val.map(Todo))`, rendered
  again as a whole.

## Events and forms

```jsx
// React
import { useState } from "react";

export default function Greeting() {
  const [name, setName] = useState("");
  return (
    <div>
      {/* onChange fires on each keystroke */}
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <p>Hello {name}</p>
    </div>
  );
}
```

```js
// Bau.js, ui/greeting.js
export default function greeting(context) {
  const { bau } = context;
  const { div, input, p } = bau.tags;
  const name = bau.state("");

  function Greeting() {
    return div(
      // The native input event
      input({
        value: name,
        oninput: (event) => (name.val = event.target.value),
      }),
      p(() => `Hello ${name.val}`),
    );
  }

  return { Greeting };
}
```

- Event props are the native ones, in lower case: `onclick`, `oninput`, `onsubmit`. **`onClick` does
  not work**: it becomes an attribute holding the text of the function. React's `onChange` is the
  native `input` event; the native `change` fires when the field loses the focus.
- Prefer uncontrolled forms: read the fields by name on submit, `const { title } =
  event.currentTarget.elements`. The inputs keep what the user typed; no state per field.
- Validation: `setCustomValidity()` and `form.checkValidity()`, the message of the `invalid` event
  in a local state. Form libraries (react-hook-form, Formik) are not needed.
