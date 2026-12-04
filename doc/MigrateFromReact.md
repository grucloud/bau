# Migrating a React app to Bau.js

A plan to move a React app to Bau.js, and for each React API, the Bau.js way to do the same thing.

## What changes

- **A component is made in two phases.** A factory takes the context and returns the component function; the component function takes props and children and returns a DOM element. The factory runs once, usually in the factory of the parent: it creates the styles, the sub-components and the states. The component function runs for each element created, and is not called again when a state changes. React calls a component again on every change and compares the result; in Bau.js, only the functions that read a state, a reactive child or prop, run again. There is no re-render of a component, so there is no `memo`, `useMemo` or `useCallback` to prevent one.
- **The context is a parameter, not an API.** The context, `{ bau, css, config, stores, ... }`, is created once and given to each factory, which passes it to the factories of its sub-components. This replaces React's `createContext`, the Provider and `useContext`: a component reads what it needs from the context in its factory.
- **State is an object with `.val`.** `bau.state(0)` is read and written through `.val`. Reading `.val` inside a function given to the DOM, or to `bau.derive`, subscribes that function. Reading it in the factory or in the component function does not: that code does not run again.
- **Props are not reactive by themselves.** A parent passes a value, which is read once, or a state or a function, which the child reads where it renders.
- **Updates are batched**: the changes made by a handler are applied together, in a microtask once it returns, before the next paint. The DOM is not updated synchronously.
- **No build step is needed**: no JSX, no compiler. Tags are functions: `div({ class: "card" }, h1("Title"))`.

## The examples

Each example below is complete, React then Bau.js. A React example is a component file. A Bau.js example is one or more files, each a factory taking the context; `main.js` creates the context once and mounts the top component:

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import app from "./ui/app";

const context = createContext({ config: {} });
const App = app(context);

document.getElementById("app").replaceChildren(App());
```

An example using a store adds it to the context in `main.js`, before the factories: `context.stores = { user: userStore(context) }`.

## The plan

1. **Set up.** Add `@grucloud/bau`, `@grucloud/bau-css`, `@grucloud/bau-ui` and `@grucloud/bau-router`. Create the context once in `main.ts`: `createContext({ config })` from `@grucloud/bau-ui/context` gives `{ bau, css, window, config, ... }`. Keep Vite; remove the React plugin when the last React component is gone.
2. **Move the shared state first.** Redux, Zustand, MobX or the React contexts holding app data become stores: one file per store in `src/stores`, holding `bau.state`s and the functions that change them, put on `context.stores`. React and Bau.js can both use them during the migration (see [Running both](#running-both)).
3. **Move the routing.** React Router becomes `BauRouter` with a route tree and lazy pages. Pages not migrated yet are React islands mounted by a Bau.js page.
4. **Move the pages one by one, leaves first** within a page: shared components (buttons, inputs, dialogs) first, or bau-ui's. Each step ships.
5. **Move the tests.** End to end tests (Playwright, Cypress) keep working if they use roles, labels and text. Component tests written with React Testing Library are rewritten with Vitest in browser mode, as in `bau/test`.
6. **Remove React** once no island is left.

The [kanban](../examples/kanban-task-management) and [feed-reader](../examples/feed-reader) examples show the target structure: context, stores, routes, pages and dialogs.

## The React APIs, the Bau.js way

| React | Bau.js |
|---|---|
| JSX `<div className="a">` | `div({ class: "a" })` |
| Fragment `<>...</>` | an array: `[h1(), p()]` |
| `children` | the rest arguments: `Card(props, ...children)`; see [Children](#children) |
| `Children.map`, `Children.count` | `children` is an array: `children.map`, `children.length` |
| named slots, render props | component functions given as props: `Card({ Header, Footer })` |
| `cloneElement` | the data, given as props: the component creates the elements |
| `{cond && <X />}` | `() => (cond.val ? X() : div())` |
| `list.map(... key=...)` | `bau.loop(state, ul(), renderItem, { key })`, or `.map` in a reactive function |
| `onClick`, `onChange` | `onclick`, `oninput`: the native events, in lower case |
| `useState` | `bau.state(initial)` |
| `useReducer` | a store: states and the functions that change them |
| `useMemo` | `bau.derive(() => ...)` |
| `useCallback`, `React.memo` | not needed: nothing re-renders a whole component |
| `useEffect` on a change | `bau.derive(() => ...)` at module or factory level, or a reactive prop |
| `useEffect` on mount and unmount | `bauMounted` / `bauUnmounted` |
| `useLayoutEffect` | `bauMounted`: called before the first paint of the element, its layout known |
| `useRef` to an element | `bauCreated` / `bauMounted` `({ element })`, `event.currentTarget` |
| `useRef` for a value | a `let` in the closure of the component |
| `forwardRef`, `useImperativeHandle` | the parent keeps the element it created, or the factory returns functions |
| `createContext`, Provider, `useContext` | the context object given to every component factory, which destructures it: stores for data, CSS variables for a theme |
| `useId` | a counter in the factory |
| `useSyncExternalStore` | a state set by the source's events: `bauMounted` / `bauUnmounted`, or a store |
| `lazy`, `Suspense` | `Lazy` from `@grucloud/bau-ui/lazy` |
| error boundary | `Lazy`'s `error`, or `try` / `catch` in the code that loads data |
| `createPortal` | `<dialog>` with `showModal()`, the `popover` attribute: the top layer |
| `startTransition`, `useTransition`, `useDeferredValue` | nothing to mark; postpone a heavy state, and a `pending` state |
| actions, `useActionState`, `useOptimistic` | `onsubmit` and states for pending, error and the optimistic value |
| `dangerouslySetInnerHTML` | `innerHTML: html`, or `bauCreated` |
| `style={{ color }}` | `style: "color: red"`, or `style: () => ...` |
| CSS modules, styled-components | `css` from bau-css, returning a class name |
| React Router | `@grucloud/bau-router` |

### Elements and components

```jsx
// React
import "./card.css";

export function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Card title="Hello">
      <p>Body</p>
    </Card>
  );
}
```

```js
// Bau.js, ui/card.js
export default function card(context) {
  const { bau, css } = context;
  const { section, h2 } = bau.tags;
  const className = css`
    padding: 1rem;
  `;

  return function Card({ title, ...props }, ...children) {
    return section({ ...props, class: [className, props.class] }, h2(title), ...children);
  };
}

// ui/app.js
import card from "./card";

export default function app(context) {
  const { bau } = context;
  const { p } = bau.tags;
  const Card = card(context);

  return function App() {
    return Card({ title: "Hello" }, p("Body"));
  };
}
```

- `className` is `class`; it takes a list too: `class: [className, open ? "open" : "", props.class]`. `htmlFor` works, as `for`.
- Two phases:
  1. **The factory**, `card(context)`, runs once: it takes the context, creates the styles, the sub-components and the states, and returns the component function.
  2. **The component function**, `Card(props, ...children)`, runs for each card: it returns a DOM element, rendered from its props. It is not called again when a state changes; the functions inside it that read a state are.
- The factory is called where the component is used, usually in the factory of its parent: `const Card = card(context);`, then `Card({ title: "Hello" }, p("..."))` in the parent's component function.
- A component takes one object of props, then children.
- A Fragment is an array of elements, given as children; see [Fragment](#fragment).

### Fragment

A Fragment groups elements without adding one around them, where a wrapper is not allowed or breaks the layout: the cells of a row, the `dt` and `dd` of a list, the children of a flex or grid container. In Bau.js it is an array: tags take arrays as children, at any depth, and a reactive function returns one the same way.

The cells of a row:

```jsx
// React
function Columns() {
  return (
    <>
      <td>Hello</td>
      <td>World</td>
    </>
  );
}

export default function HelloTable() {
  return (
    <table>
      <tbody>
        <tr>
          <Columns />
        </tr>
      </tbody>
    </table>
  );
}
```

```js
// Bau.js, ui/helloTable.js
export default function helloTable(context) {
  const { bau } = context;
  const { table, tbody, tr, td } = bau.tags;

  function Columns() {
    return [td("Hello"), td("World")];
  }

  return function HelloTable() {
    return table(tbody(tr(Columns())));
  };
}
```

A `dt` and a `dd` per item:

```jsx
// React
import { Fragment, useState } from "react";

export default function Glossary() {
  const [items, setItems] = useState([
    { id: 1, term: "Bau.js", description: "A UI library" },
  ]);
  const add = () =>
    setItems([...items, { id: items.length + 1, term: "Vite", description: "A build tool" }]);

  return (
    <div>
      <dl>
        {items.map((item) => (
          <Fragment key={item.id}>
            <dt>{item.term}</dt>
            <dd>{item.description}</dd>
          </Fragment>
        ))}
      </dl>
      <button onClick={add}>Add</button>
    </div>
  );
}
```

```js
// Bau.js, ui/glossary.js
export default function glossary(context) {
  const { bau } = context;
  const { div, dl, dt, dd, button } = bau.tags;
  const items = bau.state([{ id: 1, term: "Bau.js", description: "A UI library" }]);
  const add = () =>
    items.val.push({ id: items.val.length + 1, term: "Vite", description: "A build tool" });

  return function Glossary() {
    return div(
      dl(() => items.val.map((item) => [dt(item.term), dd(item.description)])),
      button({ onclick: add }, "Add")
    );
  };
}
```

Several elements in a condition:

```jsx
// React
import { useState } from "react";

export default function Welcome() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      {loggedIn ? (
        <>
          <h1>Welcome</h1>
          <p>Logged in</p>
        </>
      ) : (
        <p>Please log in</p>
      )}
      <button onClick={() => setLoggedIn(!loggedIn)}>{loggedIn ? "Log out" : "Log in"}</button>
    </div>
  );
}
```

```js
// Bau.js, ui/welcome.js
export default function welcome(context) {
  const { bau } = context;
  const { div, h1, p, button } = bau.tags;
  const loggedIn = bau.state(false);

  return function Welcome() {
    return div(
      () => (loggedIn.val ? [h1("Welcome"), p("Logged in")] : p("Please log in")),
      button(
        { onclick: () => (loggedIn.val = !loggedIn.val) },
        () => (loggedIn.val ? "Log out" : "Log in")
      )
    );
  };
}
```

There is no `key`: a list that changes often is rendered with `bau.loop`, one element per item; see [Lists and keys](#lists-and-keys).

### Children

The children of a component are the rest arguments of its component function: `Card(props, ...children)`. They are created by the caller before the component runs: DOM elements, text, arrays, or functions that read a state.

```jsx
// React
export function Card({ title, children, ...props }) {
  return (
    <section {...props}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Card title="Hi">
        <p>a</p>
        <p>b</p>
      </Card>
      <Card>
        <p>a</p>
      </Card>
    </div>
  );
}
```

```js
// Bau.js, ui/card.js
import { toPropsAndChildren } from "@grucloud/bau";

export default function card(context) {
  const { bau } = context;
  const { section, h2 } = bau.tags;

  return function Card(...args) {
    const [{ title, ...props }, children] = toPropsAndChildren(args);
    return section(props, title && h2(title), ...children);
  };
}

// ui/app.js
import card from "./card";

export default function app(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const Card = card(context);

  return function App() {
    return div(Card({ title: "Hi" }, p("a"), p("b")), Card(p("a")));
  };
}
```

`toPropsAndChildren` makes the props optional, as the components of bau-ui do: `Card(p("a"))`. Without it, a call without props gives `{}`: `Card({}, p("a"))`.

- **Named slots**: component functions given as props, with a capital letter. The component calls them where the part goes:

  ```jsx
  // React
  export function Card({ header, footer, children }) {
    return (
      <section>
        <header>{header}</header>
        {children}
        {footer && <footer>{footer}</footer>}
      </section>
    );
  }

  export default function App() {
    return (
      <Card header={<h2>Title</h2>} footer={<button>Save</button>}>
        <p>Body</p>
      </Card>
    );
  }
  ```

  ```js
  // Bau.js, ui/card.js
  export default function card(context) {
    const { bau } = context;
    const { section, header, footer } = bau.tags;

    return function Card({ Header, Footer }, ...children) {
      return section(header(Header()), ...children, Footer && footer(Footer()));
    };
  }

  // ui/app.js
  import card from "./card";

  export default function app(context) {
    const { bau } = context;
    const { h2, p, button } = bau.tags;
    const Card = card(context);

    return function App() {
      return Card({ Header: () => h2("Title"), Footer: () => button("Save") }, p("Body"));
    };
  }
  ```

  bau-ui does the same: its accordion and tabs take items with a `Header` and a `Content`, its select an `Option`.

- **`Children.map`, `Children.count`**: `children` is an array.

  ```jsx
  // React
  import { Children } from "react";

  export function List({ children }) {
    return (
      <div>
        <span>{Children.count(children)} items</span>
        <ul>
          {Children.map(children, (child) => (
            <li>{child}</li>
          ))}
        </ul>
      </div>
    );
  }

  export default function App() {
    return (
      <List>
        Apples
        <b>Pears</b>
      </List>
    );
  }
  ```

  ```js
  // Bau.js, ui/list.js
  export default function list(context) {
    const { bau } = context;
    const { div, span, ul, li } = bau.tags;

    return function List(props, ...children) {
      return div(span(`${children.length} items`), ul(children.map((child) => li(child))));
    };
  }

  // ui/app.js
  import list from "./list";

  export default function app(context) {
    const { bau } = context;
    const { b } = bau.tags;
    const List = list(context);

    return function App() {
      return List({}, "Apples", b("Pears"));
    };
  }
  ```

- **`cloneElement`**, to add props to the children: a child is already a DOM element, its props are set. The parent gets the data instead, and creates the elements:

  ```jsx
  // React
  import { Children, cloneElement, useState } from "react";

  export function Tabs({ selected, onSelect, children }) {
    return (
      <div>
        {Children.map(children, (child) =>
          cloneElement(child, {
            "aria-selected": String(selected == child.props.id),
            onClick: () => onSelect(child.props.id),
          })
        )}
      </div>
    );
  }

  export default function App() {
    const [selected, setSelected] = useState("a");
    return (
      <Tabs selected={selected} onSelect={setSelected}>
        <button id="a">A</button>
        <button id="b">B</button>
      </Tabs>
    );
  }
  ```

  ```js
  // Bau.js, ui/tabs.js
  export default function tabs(context) {
    const { bau } = context;
    const { div, button } = bau.tags;
    const selected = bau.state("a");

    return function Tabs({ tabs }) {
      return div(
        tabs.map(({ id, label }) =>
          button(
            {
              id,
              "aria-selected": () => String(selected.val == id),
              onclick: () => (selected.val = id),
            },
            label
          )
        )
      );
    };
  }

  // ui/app.js
  import tabs from "./tabs";

  export default function app(context) {
    const Tabs = tabs(context);

    return function App() {
      return Tabs({
        tabs: [
          { id: "a", label: "A" },
          { id: "b", label: "B" },
        ],
      });
    };
  }
  ```

- **Render props**: a component given as a prop, as the slots above.

  ```jsx
  // React
  export function UserList({ users, renderUser }) {
    return (
      <ul>
        {users.map((user) => (
          <li key={user.id}>{renderUser(user)}</li>
        ))}
      </ul>
    );
  }

  const users = [
    { id: 1, name: "Ada" },
    { id: 2, name: "Grace" },
  ];

  export default function App() {
    return <UserList users={users} renderUser={(user) => <b>{user.name}</b>} />;
  }
  ```

  ```js
  // Bau.js, ui/userList.js
  export default function userList(context) {
    const { bau } = context;
    const { ul, li } = bau.tags;

    return function UserList({ users, User }) {
      return ul(users.map((user) => li(User(user))));
    };
  }

  // ui/app.js
  import userList from "./userList";

  const users = [
    { id: 1, name: "Ada" },
    { id: 2, name: "Grace" },
  ];

  export default function app(context) {
    const { bau } = context;
    const { b } = bau.tags;
    const UserList = userList(context);

    return function App() {
      return UserList({ users, User: ({ name }) => b(name) });
    };
  }
  ```

- **Reactive children** go through: a function given as a child is still updated inside the component. `Card` is the one of the first example above.

  ```jsx
  // React
  import { useState } from "react";
  import { Card } from "./Card";

  export default function App() {
    const [count, setCount] = useState(0);
    // App renders again on each click, and Card with it
    return (
      <div>
        <Card title="Count">
          <p>count {count}</p>
        </Card>
        <button onClick={() => setCount(count + 1)}>+1</button>
      </div>
    );
  }
  ```

  ```js
  // Bau.js, ui/app.js
  import card from "./card";

  export default function app(context) {
    const { bau } = context;
    const { div, p, button } = bau.tags;
    const Card = card(context);
    const count = bau.state(0);

    return function App() {
      return div(
        // Only this function runs again on each click
        Card({ title: "Count" }, () => p(`count ${count.val}`)),
        button({ onclick: () => count.val++ }, "+1")
      );
    };
  }
  ```

A child is an element, not a description of one: a component can place it, wrap it or count it, not render it twice or change its props. An element appended twice is moved, not copied.

### Props that change

In React, a parent re-renders and the child receives new props. In Bau.js, the parent passes a state, or a function, and the child reads it where it renders:

```jsx
// React
import { useState } from "react";

function Counter({ count }) {
  return <span>{count} items</span>;
}

export default function Parent() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Counter count={count} />
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  );
}
```

```js
// Bau.js, ui/counter.js
export default function counter(context) {
  const { bau } = context;
  const { span } = bau.tags;

  // count is a state: read where it is rendered
  return function Counter({ count }) {
    return span(() => `${count.val} items`);
  };
}

// ui/parent.js
import counter from "./counter";

export default function parent(context) {
  const { bau } = context;
  const { div, button } = bau.tags;
  const Counter = counter(context);
  const count = bau.state(0);

  return function Parent() {
    return div(Counter({ count }), button({ onclick: () => count.val++ }, "Add"));
  };
}
```

A value read once, like a title that never changes, is passed as is.

### Conditional rendering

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
      {user ? <Profile user={user} /> : <Login onLogin={() => setUser({ name: "Ada" })} />}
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

  return function App() {
    return div(() =>
      user.val
        ? Profile({ user: user.val })
        : Login({ onLogin: () => (user.val = { name: "Ada" }) })
    );
  };
}
```

The function runs again when `user` changes. It returns an element, an array or text; returning `div()` for nothing keeps the markup explicit. See [Conditional rendering](./BauConditionalRendering.md).

### Lists and keys

```jsx
// React
import { useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, title: "Todo 1" }]);
  const add = () => setTodos([...todos, { id: todos.length + 1, title: `Todo ${todos.length + 1}` }]);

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

  return function TodoList() {
    return div(
      // push, splice, sort... update only the elements concerned
      bau.loop(todos, ul(), (todo) => li(todo.title), { key: (todo) => todo.id }),
      button({ onclick: add }, "Add")
    );
  };
}
```

- Without `key`, the item object is its key: a new object is a new element.
- An item whose properties change is rendered again; give the element a `bauUpdate(element, item)` to update it in place instead.
- A small list can stay a `.map` in a reactive function: `() => ul(todos.val.map(Todo))`, rendered again as a whole.

### Events and forms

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

  return function Greeting() {
    return div(
      // The native input event
      input({ value: name, oninput: (event) => (name.val = event.target.value) }),
      p(() => `Hello ${name.val}`)
    );
  };
}
```

- Event props are the native ones, in lower case: `onclick`, `oninput`, `onsubmit`. **`onClick` does not work**: it becomes an attribute holding the text of the function. React's `onChange` is the native `input` event; the native `change` fires when the field loses the focus.
- Prefer uncontrolled forms: read the fields by name on submit, `const { title } = event.currentTarget.elements`. The inputs keep what the user typed; no state per field.
- Validation: `setCustomValidity()` and `form.checkValidity()`, the message of the `invalid` event in a local state. Form libraries (react-hook-form, Formik) are not needed.

### useState and useReducer

```jsx
// React
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount((count) => count + 1)}>Clicked {count} times</button>;
}
```

```js
// Bau.js, ui/counter.js
export default function counter(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const count = bau.state(0);

  return function Counter() {
    return button({ onclick: () => count.val++ }, () => `Clicked ${count.val} times`);
  };
}
```

- Objects and arrays in a state are proxies: `todos.val.push(todo)`, `todo.done = true` and `todos.val[2] = other` update the DOM, with no copy. Replacing the value works too: `todos.val = [...]`.
- A state used by one component is created in its factory function. A state shared by several components goes to a store.
- `useReducer`: a store with the states and a function per action, `addTodo`, `removeTodo`.

### useMemo, useCallback, memo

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
    [todos, showDone]
  );

  return (
    <div>
      <label>
        <input type="checkbox" checked={showDone} onChange={(event) => setShowDone(event.target.checked)} />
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
  const visible = bau.derive(() => todoList.val.filter((todo) => showDone.val || !todo.done));

  return function Todos() {
    return div(
      label(
        input({ type: "checkbox", checked: showDone, onchange: (event) => (showDone.val = event.target.checked) }),
        "Show done"
      ),
      () => ul(visible.val.map((todo) => li(todo.title)))
    );
  };
}
```

`useMemo` keeps a value computed from others between renders: React calls the component again on each change, and `useMemo` avoids computing the value again when its dependencies did not change. `bau.derive` is a state computed from other states:

- **No dependency list.** The states read while it computes are its dependencies, recorded on each run, `todoList` and `showDone` here. A `push` or a property set on an item of a state array counts as a change.
- **Computed once, then on change.** It runs when it is created, and again when one of its states changes. Read without a change, it gives the same value without computing it again.
- **Up to date at once.** After `showDone.val = false`, `visible.val` is already the new list; the DOM showing it is updated once the code that changed `showDone` returns, before the next paint.
- **Read like a state.** `visible.val`, inside a reactive function to render it, `() => ul(visible.val.map(...))`, or passed to a child as a state. It is read-only: do not set `visible.val`, and do not set, inside it, a state it reads.
- **In the factory, not in the component function.** A derive is never unsubscribed: created in the component function, there would be one more for each element created.

A value used once, cheap to compute, needs no derive: compute it in the reactive function, `() => ul(todoList.val.filter((todo) => !todo.done).map((todo) => li(todo.title)))`. A derive is for a value read in several places, or expensive. See [Derive](./BauDerive.md).

`useCallback` and `React.memo` exist to avoid re-rendering a component: in Bau.js, handlers are created once with the element.

### useEffect

A `useEffect` does one of four things; each has its own way:

- **Run code when a state changes**: `bau.derive`. It runs when it is created, then each time a state it reads changes: no dependency list. A derive is never unsubscribed: create it in the factory, not in the component function, which runs for each element created.

```jsx
// React
import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("count", count);
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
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
    return button({ onclick: () => count.val++ }, () => `Clicked ${count.val} times`);
  };
}
```

- **Update the DOM from a state**: not an effect, a reactive prop or child. It is cleaned up with its element.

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

- **Subscribe on mount, clean up on unmount** (a listener, a timer, a socket): `bauMounted` and `bauUnmounted` on the element. See [Lifecycle](./BauLifecycle.md).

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
        bauMounted: () => (interval = setInterval(() => (now.val = new Date()), 1000)),
        bauUnmounted: () => clearInterval(interval),
      },
      () => now.val.toLocaleTimeString()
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

  return error ? <p role="alert">{error}</p> : user ? <p>{user.name}</p> : <p>Loading…</p>;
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
      error.val ? p({ role: "alert" }, error.val) : user.val ? p(user.val.name) : p("Loading…")
    );
  };
}
```

A cache like React Query's is a store: a state per key, filled on first use.

#### useLayoutEffect

`useLayoutEffect` runs once React has updated the DOM, before the browser paints: to measure an element and render from its size, without showing the first render for a frame. `bauMounted` is called at the same moment: in the frame the element is added to the document, before the paint. A state set there is applied before the paint too.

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
        bauMounted: ({ element }) => (width.val = element.getBoundingClientRect().width),
      },
      () => `Width: ${width.val}px`
    );
  };
}
```

### useRef

- **To an element**: a component does not keep its own element. A handler uses `event.currentTarget`, its `form`, its `closest("dialog")`. To act on mount: `bauMounted: ({ element }) => element.focus()`, or `autofocus`. A parent may keep the element of a child it created, to call its API: `dialogEl.showModal()`.
- **For a value that is not rendered** (a timer id, the previous value): a `let` in the factory or render function.

`forwardRef` and `useImperativeHandle`: the parent holds the element it created, or the factory returns the functions that drive the component, like a toaster returning `{ showToast, hideToast }`.

### Context

React's `createContext` and `useContext` pass values down the tree. In Bau.js, the factory pattern replaces them: the context, `{ bau, css, config, stores, navigate }`, is given to every component factory, which gives it to the factories of its sub-components, and destructures what it needs. There is no Provider and no `useContext`. What a React context holds goes in the context object, depending on what it is: data goes to a store; a theme goes to CSS.

#### A context of data: a store

```jsx
// React
import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

function Toolbar() {
  const { user, setUser } = useContext(UserContext);
  return (
    <div>
      <span>Hello {user.name}</span>
      <button onClick={() => setUser({ name: "Grace" })}>Switch user</button>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState({ name: "Ada" });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Toolbar />
    </UserContext.Provider>
  );
}
```

```js
// Bau.js, stores/userStore.js
export default function userStore({ bau }) {
  return { user: bau.state({ name: "Ada" }) };
}

// ui/toolbar.js
export default function toolbar(context) {
  const { bau, stores } = context;
  const { div, span, button } = bau.tags;
  const { user } = stores.user;

  return function Toolbar() {
    return div(
      span(() => `Hello ${user.val.name}`),
      button({ onclick: () => (user.val = { name: "Grace" }) }, "Switch user")
    );
  };
}
```

- `UserContext.Provider` is the store, created once in `main.js`; `useContext(UserContext)` is `stores.user`, destructured in the factory.
- `setUser` is setting the state: `user.val = { name: "Grace" }`, or `user.val.name = "Grace"`. Only the text reading `user.val.name` is updated, not every component under the Provider.

#### A theme context: CSS

```jsx
// React
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function Button({ children, ...props }) {
  const { theme } = useContext(ThemeContext);
  return (
    <button {...props} className={`button ${theme}`}>
      {children}
    </button>
  );
}

function ThemeSwitch() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <Button onClick={() => setTheme(theme == "light" ? "dark" : "light")}>Toggle theme</Button>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeSwitch />
      {/* A subtree with another theme */}
      <ThemeContext.Provider value={{ theme: "dark" }}>
        <section>
          <Button>Always dark</Button>
        </section>
      </ThemeContext.Provider>
    </ThemeContext.Provider>
  );
}
```

The theme is not given to the components. A `data-theme` attribute on `<html>` switches CSS variables, which the components use; this is how bau-ui's `themeSwitch` and global style work. A subtree with another theme, a nested Provider in React, gets the attribute; the cascade does the rest:

```css
/* Bau.js, style.css */
:root {
  --bg: white;
  --fg: black;
}
[data-theme="dark"] {
  --bg: #121212;
  --fg: #e3e3e3;
}
```

```js
// Bau.js, ui/button.js
export default function button(context) {
  const { bau, css } = context;
  // No theme here: the variables
  const className = css`
    background: var(--bg);
    color: var(--fg);
  `;

  return function Button(props, ...children) {
    return bau.tags.button({ ...props, class: className }, ...children);
  };
}

// ui/themeSwitch.js
import button from "./button";

export default function themeSwitch(context) {
  const { window } = context;
  const Button = button(context);
  const toggle = () => {
    const root = window.document.documentElement;
    root.dataset.theme = root.dataset.theme == "dark" ? "light" : "dark";
  };

  return function ThemeSwitch() {
    return Button({ onclick: toggle }, "Toggle theme");
  };
}

// ui/app.js
import button from "./button";
import themeSwitch from "./themeSwitch";

export default function app(context) {
  const { bau } = context;
  const { div, section } = bau.tags;
  const Button = button(context);
  const ThemeSwitch = themeSwitch(context);

  return function App() {
    return div(
      ThemeSwitch(),
      // A subtree with another theme
      section({ "data-theme": "dark" }, Button({}, "Always dark"))
    );
  };
}
```

- `ThemeContext` is CSS variables; no component reads the theme, none renders again when it changes: the browser repaints.
- A nested Provider of the theme is `data-theme="dark"` on the element of the subtree.
- Another value for a subtree, not a theme, is a prop, or a factory option: `button(context, { variant: "outline" })`.

### useSyncExternalStore

`useSyncExternalStore` reads a value from outside React that can change: the online status, a media query, the size of the window, a store like Redux or Zustand. React calls `subscribe` to listen to it and `getSnapshot` to read it, and renders again when it changes.

In Bau.js, the value is a state set by the source's events; a function reading it renders again on its own. The online status of react.dev, both ways:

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

function useOnlineStatus() {
  return useSyncExternalStore(subscribe, () => navigator.onLine);
}

export default function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}
```

```js
// Bau.js, ui/statusBar.js
export default function statusBar(context) {
  const { bau, window } = context;
  const { h1 } = bau.tags;
  const online = bau.state(window.navigator.onLine);
  const update = () => (online.val = window.navigator.onLine);

  return function StatusBar() {
    return h1(
      {
        // Listened while the element is in the page
        bauMounted: () => {
          update();
          window.addEventListener("online", update);
          window.addEventListener("offline", update);
        },
        bauUnmounted: () => {
          window.removeEventListener("online", update);
          window.removeEventListener("offline", update);
        },
      },
      () => (online.val ? "✅ Online" : "❌ Disconnected")
    );
  };
}
```

- `subscribe` is the listeners added in `bauMounted`, its cleanup `bauUnmounted`.
- `getSnapshot` is the `online` state; `update()` in `bauMounted` reads the value again, in case it changed before.
- Rendering again on a change is the function reading `online.val`.

A media query is the same, with the `change` event of `matchMedia`:

```jsx
// React
import { useSyncExternalStore } from "react";

const query = window.matchMedia("(max-width: 600px)");

function subscribe(callback) {
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useIsMobile() {
  return useSyncExternalStore(subscribe, () => query.matches);
}

export default function Layout() {
  const isMobile = useIsMobile();
  return <p>{isMobile ? "📱 Mobile" : "🖥️ Desktop"}</p>;
}
```

```js
// Bau.js, ui/layout.js
export default function layout(context) {
  const { bau, window } = context;
  const { p } = bau.tags;
  const query = window.matchMedia("(max-width: 600px)");
  const isMobile = bau.state(query.matches);
  const update = () => (isMobile.val = query.matches);

  return function Layout() {
    return p(
      {
        bauMounted: () => {
          update();
          query.addEventListener("change", update);
        },
        bauUnmounted: () => query.removeEventListener("change", update),
      },
      () => (isMobile.val ? "📱 Mobile" : "🖥️ Desktop")
    );
  };
}
```

When only the style changes, a CSS `@media` rule is enough, with no JavaScript: a media query in JavaScript is for what is rendered, like a menu replaced by a drawer.

A source read by many components is listened to once, for the whole app, in a store. In React, each component using the hook subscribes:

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

// The hook used by many components; each of them listens
export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, () => navigator.onLine);
}

export default function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}
```

```js
// Bau.js, stores/onlineStore.js
export default function onlineStore({ bau, window }) {
  const online = bau.state(window.navigator.onLine);
  window.addEventListener("online", () => (online.val = true));
  window.addEventListener("offline", () => (online.val = false));
  return { online };
}

// ui/statusBar.js
export default function statusBar(context) {
  const { bau, stores } = context;
  const { h1 } = bau.tags;
  const { online } = stores.online;

  return function StatusBar() {
    return h1(() => (online.val ? "✅ Online" : "❌ Disconnected"));
  };
}
```

During the migration, Bau.js components read a Redux or Zustand store the same way, until it becomes a Bau.js store:

```jsx
// React
import { useSelector } from "react-redux";

export default function TodoCount() {
  const todos = useSelector((state) => state.todos);
  return <p>{todos.length} todos</p>;
}
```

```js
// Bau.js, ui/todoCount.js
import { store } from "../store";

// store: the Redux store of the app
export default function todoCount(context) {
  const { bau } = context;
  const { p } = bau.tags;
  const todos = bau.state(store.getState().todos);
  store.subscribe(() => (todos.val = store.getState().todos));

  return function TodoCount() {
    return p(() => `${todos.val.length} todos`);
  };
}
```

The other way round, React reading a Bau.js state with `useSyncExternalStore`, is in [Running both](#running-both).

### Code splitting, Suspense and errors

```jsx
// React
import { lazy, Suspense } from "react";

const PageSettings = lazy(() => import("./PageSettings"));

export default function Settings(props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <PageSettings {...props} />
    </Suspense>
  );
}
```

```js
// Bau.js, ui/settings.js
import lazy from "@grucloud/bau-ui/lazy";

export default function settings(context) {
  const Lazy = lazy(context);

  return function Settings(props) {
    // Calls pageSettings(context)(props) once loaded
    return Lazy({ getModule: () => import("./pageSettings"), props });
  };
}
```

`Lazy` shows a spinner while the module loads, then `module.default(context)(props)`, or an alert if it fails; `loading` and `error` replace them. There is no error boundary: an error thrown while rendering is not caught by a parent. Catch errors where they can happen: loading data, parsing input.

### Portals, modals and popovers

`createPortal` is mostly used to render a modal or a menu above the page. The browser does it: a `<dialog>` opened with `showModal()`, or an element with the `popover` attribute, are in the top layer. bau-ui's `modal` and `popover` are `<dialog>` elements opened with `showModal()`. A `<dialog>` closes on Escape; a form inside it with `method: "dialog"` closes it on submit.

### React 18 and 19 APIs

- `startTransition`, `useTransition`, `useDeferredValue`: see below.
- Actions, `useActionState`, `useFormStatus`: `onsubmit` reads the fields, sets a `pending` state, awaits the request, sets an `error` state.
- `useOptimistic`: show the change before the server answers, in a state, and take it back when the answer comes; see below.
- `use(promise)`: `.then()` setting a state, as for data fetching.
- `StrictMode`: nothing to migrate.
- Server components and server-side rendering: [bau-astro](../bau-astro), experimental, renders Bau.js components in Astro; there is no hydration, the browser renders them again. A static page can be rendered with Bau.js in Node, in a happy-dom or jsdom window: `Bau({ window })`.

### startTransition, useTransition, useDeferredValue

`startTransition` marks an update as not urgent: React's renderer can interrupt it to handle a keystroke first, and keeps the old screen until the new one is ready. React needs it because an update calls whole components again and compares their results, which can take a while. `useTransition` also gives `isPending`, and in an action, a state set after an `await` is wrapped in `startTransition`.

Bau.js has nothing to interrupt: a change of state updates only the elements that read it, and the changes of a task are applied together, once it is done, before the next paint. Each use has its own way:

- **An update that is not urgent**: usually there is nothing to do, the update is small. When it is heavy, like filtering a long list on each keystroke, postpone the heavy state instead of marking it. The input is painted at once, the list when the typing pauses; this is also what `useDeferredValue` is for:

```jsx
// React
import { useDeferredValue, useMemo, useState } from "react";

const items = ["apple", "apricot", "banana", "cherry"];

export default function Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(
    () => items.filter((item) => item.includes(deferredQuery)),
    [deferredQuery]
  );

  return (
    <div>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

```js
// Bau.js, ui/search.js
const items = ["apple", "apricot", "banana", "cherry"];

export default function search(context) {
  const { bau } = context;
  const { div, input, ul, li } = bau.tags;
  const query = bau.state("");
  // The heavy state: set when the typing pauses
  const results = bau.state(items);
  let timer;

  const oninput = (event) => {
    query.val = event.target.value;
    clearTimeout(timer);
    timer = setTimeout(() => (results.val = items.filter((item) => item.includes(query.val))), 150);
  };

  return function Search() {
    return div(
      input({ value: query, oninput }),
      () => ul(results.val.map((item) => li(item)))
    );
  };
}
```

- **`isPending`**: a state set around the work:

```jsx
// React
import { useTransition } from "react";

const saveData = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function SaveButton() {
  const [isPending, startTransition] = useTransition();
  const save = () => startTransition(async () => await saveData());

  return (
    <button disabled={isPending} onClick={save}>
      {isPending ? "Saving…" : "Save"}
    </button>
  );
}
```

```js
// Bau.js, ui/saveButton.js
const saveData = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function saveButton(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const pending = bau.state(false);

  const save = async () => {
    pending.val = true;
    try {
      await saveData();
    } finally {
      pending.val = false;
    }
  };

  return function SaveButton() {
    return button({ disabled: pending, onclick: save }, () => (pending.val ? "Saving…" : "Save"));
  };
}
```

- **In an action**: nothing to wrap. `startTransition(() => setMessages(...))` is `messages.val.push(...)`, as in the useOptimistic example below.

A limit: React can spread a long render over several frames, Bau.js cannot. An update creating thousands of elements, like 10,000 rows, holds the page for that frame either way: show fewer rows, with pagination or a virtual list, or render them in parts over several frames. For lists that change, `bau.loop` with a key updates only the rows concerned.

### useOptimistic

An optimistic update shows the result of an action before the server confirms it, so the page answers at once instead of waiting for the network. It is used when the action almost always succeeds and its result is known in advance:

- sending a message in a chat or a comment thread: shown at once, marked as being sent;
- a like, a star, a vote: the counter changes on click;
- checking a todo, renaming an item, moving a card between columns;
- adding an item to a cart or a list.

If the server refuses the action, the change is taken back and an error is shown. It is not for actions whose result the client cannot guess, like a payment or a search, nor where showing a wrong state for a moment would mislead.

React 19's `useOptimistic` keeps an optimistic copy of a state while an action runs, and drops it when the action ends. In the example below, a message is shown at once, marked as being sent, then replaced by the message sent, or removed if sending failed. The Bau.js version runs in [examples/optimistic-messages](../examples/optimistic-messages), with a mock server.

```jsx
// React
import { startTransition, useOptimistic, useState } from "react";
import deliverMessage from "./deliverMessage";

export default function Thread() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, text) => [...state, { text, sending: true }]
  );

  async function sendMessage(formData) {
    const text = formData.get("message");
    addOptimisticMessage(text);
    setError("");
    try {
      const sent = await deliverMessage(text);
      startTransition(() => setMessages((messages) => [...messages, sent]));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      <ul>
        {optimisticMessages.map((message, index) => (
          <li key={index}>
            {message.text}
            {message.sending && <small> (Sending...)</small>}
          </li>
        ))}
      </ul>
      {error && <p className="error">{error}</p>}
      <form action={sendMessage}>
        <input name="message" />
        <button>Send</button>
      </form>
    </div>
  );
}
```

```js
// Bau.js, ui/thread.js
import deliverMessage from "./deliverMessage";

// The messages being sent are a state of their own
export default function thread(context) {
  const { bau } = context;
  const { div, ul, li, small, p, form, input, button } = bau.tags;
  const messages = bau.state([]);
  const sending = bau.state([]);
  const error = bau.state("");
  let lastId = 0;

  const onsubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = form.elements.message.value;
    form.reset();
    // Shown before the server answers
    const id = ++lastId;
    sending.val.push({ id, text });
    error.val = "";
    try {
      messages.val.push(await deliverMessage(text));
    } catch (e) {
      error.val = e.message;
    } finally {
      // Sent or not, it is no longer being sent
      sending.val = sending.val.filter((message) => message.id !== id);
    }
  };

  return function Thread() {
    return div(
      () =>
        ul(
          messages.val.map(({ text }) => li(text)),
          sending.val.map(({ text }) => li(text, small(" (Sending...)")))
        ),
      () => (error.val ? p({ class: "error" }, error.val) : div()),
      form({ onsubmit }, input({ name: "message" }), button("Send"))
    );
  };
}
```

React derives the optimistic list from the real one until the action ends. Bau.js keeps the two lists apart, `messages` and `sending`, and shows both. The message being sent is found by an id, not by the object: read from a state, it is a proxy, not the object pushed.

### Styling

- CSS modules, styled-components, Emotion: `css` from `@grucloud/bau-css` returns a class name; nesting with `&`. `keyframes` and `createGlobalStyles` too.
- `style={{ color: "red" }}`: **a style object is ignored**; give a string, `style: "color: red"`, or a function for a reactive one, `style: () => \`width: ${width.val}px\``.
- Tailwind and plain CSS: the class names work as they are.

### Routing

React Router's routes become a route tree for `BauRouter`: paths are regexes, named groups are the props of the page, pages are loaded with `Lazy`. Links are plain `a({ href })`, intercepted by the router; `useNavigate` is `context.navigate(path)`, `window.history.pushState` underneath. The active link: `"aria-current": () => (stores.router.pathname.val == path ? "page" : "false")`. See [the bau-app skill](../.claude/skills/bau-app/SKILL.md) for the layout and `onLocationChange`.

## Running both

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

  return function ReactIsland({ Component, props }) {
    let root;
    return div({
      bauMounted: ({ element }) => {
        root = createRoot(element);
        root.render(createElement(Component, props));
      },
      bauUnmounted: () => root.unmount(),
    });
  };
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

Shared data: React reads a Bau.js state with `useSyncExternalStore`, and writes it by setting `.val`. One `bau.derive` per state notifies React's listeners; a derive is never unsubscribed, so it is not created per listener:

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

  return function Counter() {
    return button({ onclick: () => count.val++ }, () => `Bau.js: ${count.val}`);
  };
}
```

```jsx
// React
import { useSyncExternalStore } from "react";

// counter: the store of the context, context.stores.counter
export default function Counter({ counter }) {
  const count = useSyncExternalStore(counter.subscribe, () => counter.count.val);
  return <button onClick={() => counter.count.val++}>React: {count}</button>;
}
```

To pass changing props from React to a Bau.js island, put them in a state set in a `useEffect`.

## Pitfalls

- **Reading `.val` in the body of a component** reads it once. Read it in a function: `span(() => count.val)`, or pass the state: `span(count)`.
- **`onClick`, `onChange`**: lower case, `onclick`, `oninput`.
- **`style` objects** are ignored: use a string.
- **The DOM is not updated synchronously**: the changes are applied in a microtask, once the code that made them returns. A test, or code reading the DOM, awaits before reading it, the next animation frame for instance.
- **A `bau.derive` in a render function** is created for each instance and never unsubscribed: create it in the factory or at module level.
- **Objects read from a state are proxies**: `state.val.includes(object)` and `item === object` are false for the object that was pushed. Compare by id.
- **A function that only writes states must not read them**: called while rendering, it would subscribe the render.
- **No DOM manipulation**: no `querySelector`, `append`, `classList` in components. Render from states.

## Checklist for each component

1. JSX turned into tags; `className` into `class`; events in lower case; `style` objects into strings.
2. Each `useState` a `bau.state`, local or in a store; each `.val` read in the DOM inside a function.
3. Each `useEffect` classified: derive, reactive prop, lifecycle, or fetch.
4. Lists with `bau.loop` and a key when they change often.
5. No refs to its own element, no DOM manipulation.
6. Its end to end tests pass.
