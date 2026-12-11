# Components

JSX, elements and components, Fragment, children, props that change. Part of the [React to Bau.js
skill](../SKILL.md).

## Elements and components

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

  function Card({ title }, ...children) {
    return section({ class: className }, h2(title), ...children);
  }

  return { Card };
}

// ui/app.js
import card from "./card";

export default function app(context) {
  const { bau } = context;
  const { p } = bau.tags;
  const { Card } = card(context);

  function App() {
    return Card({ title: "Hello" }, p("Body"));
  }

  return { App };
}
```

- `className` is `class`; it takes a list too: `class: [className, open ? "open" : "",
  props.class]`. `htmlFor` works, as `for`.
- Two phases:
  1. **The factory**, `card(context)`, runs once: it takes the context, creates the styles, the
     sub-components and the states, and returns the component function in an object, `{ Card }`.
  2. **The component function**, `Card(props, ...children)`, runs for each card: it returns a DOM
     element, rendered from its props. It is not called again when a state changes; the functions
     inside it that read a state are.
- The factory is called where the component is used, usually in the factory of its parent: `const
  Card = card(context);`, then `Card({ title: "Hello" }, p("..."))` in the parent's component
  function.
- A component takes one object of props, then children.

## Fragment

A Fragment groups elements without adding one around them, where a wrapper is not allowed or breaks
the layout: the children of a grid or flex container, the `dt` and `dd` of a list. In Bau.js it is
an array: tags take arrays as children, at any depth, and a reactive function returns one the same
way.

A label and its input, in a form laid out as a grid of two columns: each must be a child of the
form, a wrapper would break the grid.

```jsx
// React
// signup.css: .grid { display: grid; grid-template-columns: auto 1fr; gap: 0.5rem; }
import "./signup.css";

function Field({ id, label }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} />
    </>
  );
}

export default function Signup() {
  return (
    <form className="grid">
      <Field id="name" label="Name" />
      <Field id="email" label="Email" />
    </form>
  );
}
```

```js
// Bau.js, ui/signup.js
export default function signup(context) {
  const { bau, css } = context;
  const { form, label, input } = bau.tags;
  // Two columns: a label and its input on each row
  const className = css`
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.5rem;
  `;

  function Field({ id, label: text }) {
    return [label({ for: id }, text), input({ id, name: id })];
  }

  function Signup() {
    return form(
      { class: className },
      Field({ id: "name", label: "Name" }),
      Field({ id: "email", label: "Email" }),
    );
  }

  return { Signup };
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
    setItems([
      ...items,
      { id: items.length + 1, term: "Vite", description: "A build tool" },
    ]);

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
  const items = bau.state([
    { id: 1, term: "Bau.js", description: "A UI library" },
  ]);
  const add = () =>
    items.val.push({
      id: items.val.length + 1,
      term: "Vite",
      description: "A build tool",
    });

  function Glossary() {
    return div(
      dl(() => items.val.map((item) => [dt(item.term), dd(item.description)])),
      button({ onclick: add }, "Add"),
    );
  }

  return { Glossary };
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
      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Log out" : "Log in"}
      </button>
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

  function Welcome() {
    return div(
      () =>
        loggedIn.val ? [h1("Welcome"), p("Logged in")] : p("Please log in"),
      button({ onclick: () => (loggedIn.val = !loggedIn.val) }, () =>
        loggedIn.val ? "Log out" : "Log in",
      ),
    );
  }

  return { Welcome };
}
```

There is no `key`: a list that changes often is rendered with `bau.loop`, one element per item; see
[Lists and keys](rendering.md#lists-and-keys).

## Children

The children of a component are the rest arguments of its component function: `Card(props,
...children)`. They are created by the caller before the component runs: DOM elements, text, arrays,
or functions that read a state.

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

  function Card(...args) {
    const [{ title, ...props }, children] = toPropsAndChildren(args);
    return section(props, title && h2(title), ...children);
  }

  return { Card };
}

// ui/app.js
import card from "./card";

export default function app(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const { Card } = card(context);

  function App() {
    return div(Card({ title: "Hi" }, p("a"), p("b")), Card(p("a")));
  }

  return { App };
}
```

`toPropsAndChildren` makes the props optional, as the components of bau-ui do: `Card(p("a"))`.
Without it, a call without props gives `{}`: `Card({}, p("a"))`.

- **Named slots**: component functions given as props, with a capital letter. The component calls
  them where the part goes:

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

    function Card({ Header, Footer }, ...children) {
      return section(header(Header()), ...children, Footer && footer(Footer()));
    }

    return { Card };
  }

  // ui/app.js
  import card from "./card";

  export default function app(context) {
    const { bau } = context;
    const { h2, p, button } = bau.tags;
    const { Card } = card(context);

    function App() {
      return Card({ Header: () => h2("Title"), Footer: () => button("Save") }, p("Body"));
    }

    return { App };
  }
  ```

  bau-ui does the same: its accordion and tabs take items with a `Header` and a `Content`, its
  select an `Option`.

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

    function List(props, ...children) {
      return div(span(`${children.length} items`), ul(children.map((child) => li(child))));
    }

    return { List };
  }

  // ui/app.js
  import list from "./list";

  export default function app(context) {
    const { bau } = context;
    const { b } = bau.tags;
    const { List } = list(context);

    function App() {
      return List({}, "Apples", b("Pears"));
    }

    return { App };
  }
  ```

- **`cloneElement`**, to add props to the children: a child is already a DOM element, its props are
  set. The parent gets the data instead, and creates the elements:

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
          }),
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

    function Tabs({ tabs }) {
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
    }

    return { Tabs };
  }

  // ui/app.js
  import tabs from "./tabs";

  export default function app(context) {
    const { Tabs } = tabs(context);

    function App() {
      return Tabs({
        tabs: [
          { id: "a", label: "A" },
          { id: "b", label: "B" },
        ],
      });
    }

    return { App };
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

    function UserList({ users, User }) {
      return ul(users.map((user) => li(User(user))));
    }

    return { UserList };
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
    const { UserList } = userList(context);

    function App() {
      return UserList({ users, User: ({ name }) => b(name) });
    }

    return { App };
  }
  ```

- **Reactive children** go through: a function given as a child is still updated inside the
  component. `Card` is the one of the first example above.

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
    const { Card } = card(context);
    const count = bau.state(0);

    function App() {
      return div(
        // Only this function runs again on each click
        Card({ title: "Count" }, () => p(`count ${count.val}`)),
        button({ onclick: () => count.val++ }, "+1"),
      );
    }

    return { App };
  }
  ```

A child is an element, not a description of one: a component can place it, wrap it or count it, not
render it twice or change its props. An element appended twice is moved, not copied.

## Props that change

In React, a parent re-renders and the child receives new props. In Bau.js, the parent passes a
state, or a function, and the child reads it where it renders:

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
  function Counter({ count }) {
    return span(() => `${count.val} items`);
  }

  return { Counter };
}

// ui/parent.js
import counter from "./counter";

export default function parent(context) {
  const { bau } = context;
  const { div, button } = bau.tags;
  const { Counter } = counter(context);
  const count = bau.state(0);

  function Parent() {
    return div(Counter({ count }), button({ onclick: () => count.val++ }, "Add"));
  }

  return { Parent };
}
```

A value read once, like a title that never changes, is passed as is.
