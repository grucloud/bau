# useReducer

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A state with several fields, changed in many ways, becomes hard to follow with a `setState` call in
each handler. A reducer puts all the changes in one pure function: each action is named, the changes
are in one place and can be tested without rendering.

Used to:

- a list where items are added, edited, removed, sorted;
- a form with many fields, its validation and its submit status;
- a wizard of several steps, a state machine: idle, loading, done, failed;
- the state of a part of the app, given to its components with a context, like Redux.

## React and Bau.js

A state changed by actions, through a reducer function. In Bau.js, each action is a function that
changes the state in place: no reducer, no `dispatch`, no action objects.

## In a component

```jsx
// React
import { useReducer } from "react";

function reducer(todos, action) {
  switch (action.type) {
    case "add":
      return [...todos, { id: action.id, title: action.title }];
    case "remove":
      return todos.filter((todo) => todo.id !== action.id);
    default:
      return todos;
  }
}

export default function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  const add = () =>
    dispatch({ type: "add", id: crypto.randomUUID(), title: "New todo" });

  return (
    <div>
      <button onClick={add}>Add</button>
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

```js
// Bau.js, ui/todos.js
export default function todos(context) {
  const { bau } = context;
  const { div, button, ul, li } = bau.tags;
  const todos = bau.state([]);

  // The actions: a function each, instead of a reducer
  const add = (title) => todos.val.push({ id: crypto.randomUUID(), title });
  const remove = (id) =>
    (todos.val = todos.val.filter((todo) => todo.id != id));

  function Todos() {
    return div(button({ onclick: () => add("New todo") }, "Add"), () =>
      ul(
        todos.val.map((todo) =>
          li(todo.title, button({ onclick: () => remove(todo.id) }, "Remove")),
        ),
      ),
    );
  }

  return { Todos };
}
```

- `dispatch({ type: "add", title })` is `add(title)`: a function per `case`.
- The state is changed in place, `todos.val.push(todo)`, or replaced, `todos.val = [...]`: no copy
  is needed for the change to be seen.
- An existing reducer, pure and tested, can be kept while migrating: `const dispatch = (action) =>
  (todos.val = reducer(todos.val, action))`. Replace it with functions when convenient.

## Shared by several components: a store

A reducer often comes with a context, to give `dispatch` and the state to the components below. In
Bau.js, it is a store: the state and its actions, on the context.

```jsx
// React
import { createContext, useContext, useReducer } from "react";

function reducer(todos, action) {
  switch (action.type) {
    case "add":
      return [...todos, { id: action.id, title: action.title }];
    default:
      return todos;
  }
}

const TodosContext = createContext(null);

function AddTodo() {
  const { dispatch } = useContext(TodosContext);
  const add = () =>
    dispatch({ type: "add", id: crypto.randomUUID(), title: "New todo" });
  return <button onClick={add}>Add</button>;
}

function TodoCount() {
  const { todos } = useContext(TodosContext);
  return <p>{todos.length} todos</p>;
}

export default function App() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <TodosContext.Provider value={{ todos, dispatch }}>
      <AddTodo />
      <TodoCount />
    </TodosContext.Provider>
  );
}
```

```js
// Bau.js, stores/todoStore.js
export default function todoStore({ bau }) {
  const todos = bau.state([]);
  return {
    todos,
    addTodo: (title) => todos.val.push({ id: crypto.randomUUID(), title }),
  };
}
```

```js
// Bau.js, ui/addTodo.js
export default function addTodo(context) {
  const { bau, stores } = context;
  const { button } = bau.tags;
  const { addTodo } = stores.todo;

  function AddTodo() {
    return button({ onclick: () => addTodo("New todo") }, "Add");
  }

  return { AddTodo };
}
```

```js
// Bau.js, ui/todoCount.js
export default function todoCount(context) {
  const { bau, stores } = context;
  const { p } = bau.tags;
  const { todos } = stores.todo;

  function TodoCount() {
    return p(() => todos.val.length, " todos");
  }

  return { TodoCount };
}
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import todoStore from "./stores/todoStore.js";
import addTodo from "./ui/addTodo.js";
import todoCount from "./ui/todoCount.js";

const context = createContext({ config: {} });
// The Provider: the store, before the factories
context.stores = { todo: todoStore(context) };

const { AddTodo } = addTodo(context);
const { TodoCount } = todoCount(context);
document.getElementById("app").replaceChildren(AddTodo(), TodoCount());
```

- The Provider is the store, set on the context in `main.js`; `useContext(TodosContext)` is
  `stores.todo`, destructured in the factory. See [hook-useContext.md](hook-useContext.md).
- The store keeps the functions that change its states: the components call `addTodo`, they do not
  set `todos` themselves.
