# Migrating a React app to Bau.js

A plan to move a React app to Bau.js, and for each React API, the Bau.js way to do the same thing.

## What changes

- **A component runs once.** React calls a component again on every change and compares the result. Bau.js calls it once and returns real DOM elements; only the functions that read a state, a reactive child or prop, run again. There is no re-render of a component, so there is no `memo`, `useMemo` or `useCallback` to prevent one.
- **State is an object with `.val`.** `bau.state(0)` is read and written through `.val`. Reading `.val` inside a function given to the DOM, or to `bau.derive`, subscribes that function. Reading it in the body of a component does not: that code runs once.
- **Props are not reactive by themselves.** A parent passes a value, which is read once, or a state or a function, which the child reads where it renders.
- **Updates are applied in the next animation frame**, batched: several changes in a handler give one update.
- **No build step is needed**: no JSX, no compiler. Tags are functions: `div({ class: "card" }, h1("Title"))`.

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
| `children` | the rest arguments: `Card(props, ...children)` |
| `{cond && <X />}` | `() => (cond.val ? X() : div())` |
| `list.map(... key=...)` | `bau.loop(state, ul(), renderItem, { key })`, or `.map` in a reactive function |
| `onClick`, `onChange` | `onclick`, `oninput`: the native events, in lower case |
| `useState` | `bau.state(initial)` |
| `useReducer` | a store: states and the functions that change them |
| `useMemo` | `bau.derive(() => ...)` |
| `useCallback`, `React.memo` | not needed: nothing re-renders a whole component |
| `useEffect` on a change | `bau.derive(() => ...)` at module or factory level, or a reactive prop |
| `useEffect` on mount and unmount | `bauMounted` / `bauUnmounted` |
| `useLayoutEffect` | `bauMounted`: called in an animation frame, the layout known |
| `useRef` to an element | `bauCreated` / `bauMounted` `({ element })`, `event.currentTarget` |
| `useRef` for a value | a `let` in the closure of the component |
| `forwardRef`, `useImperativeHandle` | the parent keeps the element it created, or the factory returns functions |
| `createContext`, `useContext` | the context object passed to every component factory: stores for data, CSS variables for a theme |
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

```js
// React
function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// Bau.js: a factory, run once, returns the component
export default function card(context) {
  const { bau, css } = context;
  const { section, h2 } = bau.tags;
  const className = css`
    padding: 1rem;
  `;
  return function Card({ title, ...props }, ...children) {
    return section({ class: [className, props.class] }, h2(title), ...children);
  };
}
```

- `className` is `class`; it takes a list too: `class: [className, open ? "open" : "", props.class]`. `htmlFor` works, as `for`.
- A component takes one object of props, then children. The factory creates the styles, sub-components and shared states once.
- A Fragment is an array of elements, given as children; see [Fragment](#fragment).

### Fragment

A Fragment groups elements without adding one around them, where a wrapper is not allowed or breaks the layout: the cells of a row, the `dt` and `dd` of a list, the children of a flex or grid container. In Bau.js it is an array: tags take arrays as children, at any depth.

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

function Glossary({ items }) {
  return (
    <dl>
      {items.map((item) => (
        <Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
```

```js
// Bau.js
const Columns = () => [td("Hello"), td("World")];
table(tbody(tr(Columns())));

const Glossary = ({ items }) =>
  dl(items.map((item) => [dt(item.term), dd(item.description)]));
```

A reactive function returns an array the same way, nested or not:

```js
dl(() => items.val.map((item) => [dt(item.term), dd(item.description)]));
div(() => (loggedIn.val ? [h1("Welcome"), p("Logged in")] : p("Please log in")));
```

There is no `key`: a list that changes often is rendered with `bau.loop`, one element per item; see [Lists and keys](#lists-and-keys).

### Props that change

In React, a parent re-renders and the child receives new props. In Bau.js, the parent passes a state, or a function, and the child reads it where it renders:

```js
// The parent
const count = bau.state(0);
Counter({ count });

// The child
function Counter({ count }) {
  return span(() => `${count.val} items`);
}
```

A value read once, like a title that never changes, is passed as is.

### Conditional rendering

```js
// React
{user ? <Profile user={user} /> : <Login />}

// Bau.js
() => (user.val ? Profile({ user: user.val }) : Login())
```

The function runs again when `user` changes. It returns an element, an array or text; returning `div()` for nothing keeps the markup explicit. See [Conditional rendering](./BauConditionalRendering.md).

### Lists and keys

```js
// React
<ul>{todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>

// Bau.js: the operations on the array (push, splice, sort, set an item)
// update only the elements concerned
bau.loop(todos, ul(), (todo) => li(todo.title), { key: (todo) => todo.id });
```

- Without `key`, the item object is its key: a new object is a new element.
- An item whose properties change is rendered again; give the element a `bauUpdate(element, item)` to update it in place instead.
- A small list can stay a `.map` in a reactive function: `() => ul(todos.val.map(Todo))`, rendered again as a whole.

### Events and forms

```js
// React: onChange fires on each keystroke
<input value={name} onChange={(e) => setName(e.target.value)} />

// Bau.js: the native input event
input({ value: name, oninput: (event) => (name.val = event.target.value) });
```

- Event props are the native ones, in lower case: `onclick`, `oninput`, `onsubmit`. **`onClick` does not work**: it becomes an attribute holding the text of the function. React's `onChange` is the native `input` event; the native `change` fires when the field loses the focus.
- Prefer uncontrolled forms: read the fields by name on submit, `const { title } = event.currentTarget.elements`. The inputs keep what the user typed; no state per field.
- Validation: `setCustomValidity()` and `form.checkValidity()`, the message of the `invalid` event in a local state. Form libraries (react-hook-form, Formik) are not needed.

### useState and useReducer

```js
// React
const [count, setCount] = useState(0);
setCount((c) => c + 1);

// Bau.js
const count = bau.state(0);
count.val++;
```

- Objects and arrays in a state are proxies: `todos.val.push(todo)`, `todo.done = true` and `todos.val[2] = other` update the DOM, with no copy. Replacing the value works too: `todos.val = [...]`.
- A state used by one component is created in its factory function. A state shared by several components goes to a store.
- `useReducer`: a store with the states and a function per action, `addTodo`, `removeTodo`.

### useMemo, useCallback, memo

```js
// React
const visible = useMemo(() => todos.filter(isVisible), [todos, filter]);

// Bau.js: recomputed when a state it reads changes
const visible = bau.derive(() => todos.val.filter(isVisible(filter.val)));
```

`useCallback` and `React.memo` exist to avoid re-rendering a component: in Bau.js, handlers are created once with the element.

### useEffect

A `useEffect` does one of four things; each has its own way:

- **Run code when a state changes**: `bau.derive(() => { localStorage.setItem("todos", JSON.stringify(todos.val)); })`. Dependencies are recorded as it runs. A derive is never unsubscribed: create it at module level or in a factory, not in a render function called for each instance.
- **Update the DOM from a state**: not an effect, a reactive prop or child: `class: () => (selected.val ? "selected" : "")`. It is cleaned up with its element.
- **Subscribe on mount, clean up on unmount** (a listener, a timer, a socket): `bauMounted` and `bauUnmounted` on the element. See [Lifecycle](./BauLifecycle.md).
- **Run code when a state changes, while a component is in the page**: a derive cannot be unsubscribed, so `bauUnmounted` cannot stop one. Create one derive per state, once, that calls a set of listeners; the component adds its listener in `bauMounted` and removes it in `bauUnmounted`:

```js
// Once per state, at module level or in a store
const watchable = (state) => {
  const listeners = new Set();
  bau.derive(() => {
    const value = state.val;
    listeners.forEach((listener) => listener(value));
  });
  return (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
};
const watchCount = watchable(count);

// In a component
let unwatch;
div({
  bauMounted: () => (unwatch = watchCount((value) => console.log(value))),
  bauUnmounted: () => unwatch(),
});
```
- **Fetch data**: call the fetch where the page is created, and set states:

```js
const user = bau.state(undefined);
const error = bau.state(undefined);
fetch(`/api/users/${id}`)
  .then((response) => response.json())
  .then((value) => (user.val = value))
  .catch((e) => (error.val = e.message));

return div(() =>
  error.val ? Alert(error.val) : user.val ? Profile(user.val) : Spinner()
);
```

A cache like React Query's is a store: a state per key, filled on first use.

`useLayoutEffect` is `bauMounted`: it is called in an animation frame, once the element is in the document, its size known.

### useRef

- **To an element**: a component does not keep its own element. A handler uses `event.currentTarget`, its `form`, its `closest("dialog")`. To act on mount: `bauMounted: ({ element }) => element.focus()`, or `autofocus`. A parent may keep the element of a child it created, to call its API: `dialogEl.showModal()`.
- **For a value that is not rendered** (a timer id, the previous value): a `let` in the factory or render function.

`forwardRef` and `useImperativeHandle`: the parent holds the element it created, or the factory returns the functions that drive the component, like a toaster returning `{ showToast, hideToast }`.

### Context

React's `createContext` and `useContext` pass values down the tree. In Bau.js, the context is an object given to every component factory: `{ bau, css, config, stores, navigate }`. There is no Provider: what a React context holds goes elsewhere, depending on what it is. Data goes to a store; a theme goes to CSS.

#### A context of data: a store

```jsx
// React
const UserContext = createContext(null);

function App() {
  const [user, setUser] = useState({ name: "Ada" });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Toolbar />
    </UserContext.Provider>
  );
}

function Toolbar() {
  const { user } = useContext(UserContext);
  return <span>Hello {user.name}</span>;
}
```

```js
// Bau.js
// stores/userStore.js
export default function userStore({ bau }) {
  return { user: bau.state({ name: "Ada" }) };
}

// main.js
context.stores = { user: userStore(context) };

// ui/toolbar.js
export default function toolbar(context) {
  const { bau, stores } = context;
  const { span } = bau.tags;
  const { user } = stores.user;

  return function Toolbar() {
    return span(() => `Hello ${user.val.name}`);
  };
}
```

- `UserContext.Provider` is the store, created once in `main.js`; `useContext(UserContext)` is `stores.user`, destructured in the factory.
- `setUser` is setting the state: `user.val = { name: "Grace" }`, or `user.val.name = "Grace"`. Only the text reading `user.val.name` is updated, not every component under the Provider.

#### A theme context: CSS

```jsx
// React
const ThemeContext = createContext(null);

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ThemeSwitch />
      {/* A subtree with another theme */}
      <ThemeContext.Provider value={{ theme: "dark" }}>
        <Button>Always dark</Button>
      </ThemeContext.Provider>
    </ThemeContext.Provider>
  );
}

function ThemeSwitch() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <Button onClick={() => setTheme(theme == "light" ? "dark" : "light")}>
      Toggle theme
    </Button>
  );
}

function Button({ children, ...props }) {
  const { theme } = useContext(ThemeContext);
  return <button {...props} className={`button ${theme}`}>{children}</button>;
}
```

The theme is not given to the components. A `data-theme` attribute on `<html>` switches CSS variables, which the components use; this is how bau-ui's `themeSwitch` and global style work. A subtree with another theme, a nested Provider in React, gets the attribute; the cascade does the rest:

```css
/* Bau.js: style.css, the global CSS of the app */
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
// ui/button.js: no theme here, the variables
export default function button(context) {
  const { bau, css } = context;
  const className = css`
    background: var(--bg);
    color: var(--fg);
  `;
  return function Button(props, ...children) {
    return bau.tags.button({ ...props, class: className }, ...children);
  };
}

// ui/themeSwitch.js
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

// A dark subtree
section({ "data-theme": "dark" }, Button({}, "Always dark"));
```

- `ThemeContext` is CSS variables; no component reads the theme, none renders again when it changes: the browser repaints.
- A nested Provider of the theme is `data-theme="dark"` on the element of the subtree.
- Another value for a subtree, not a theme, is a prop, or a factory option: `button(context, { variant: "outline" })`.

### useSyncExternalStore

`useSyncExternalStore` reads a value from outside React that can change: the online status, a media query, the size of the window, a store like Redux or Zustand. React calls `subscribe` to listen to it and `getSnapshot` to read it, and renders again when it changes.

In Bau.js, the value is a state set by the source's events; a function reading it renders again on its own. The online status of react.dev, both ways:

```jsx
// React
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

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}
```

```js
// Bau.js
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
const query = window.matchMedia("(max-width: 600px)");

function subscribe(callback) {
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useIsMobile() {
  return useSyncExternalStore(subscribe, () => query.matches);
}

function Layout() {
  const isMobile = useIsMobile();
  return <p>{isMobile ? "📱 Mobile" : "🖥️ Desktop"}</p>;
}
```

```js
// Bau.js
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

A source read by many components is listened to once, for the whole app, in a store:

```js
// stores/onlineStore.js
export default function onlineStore({ bau, window }) {
  const online = bau.state(window.navigator.onLine);
  window.addEventListener("online", () => (online.val = true));
  window.addEventListener("offline", () => (online.val = false));
  return { online };
}
```

During the migration, Bau.js components read a Redux or Zustand store the same way, until it becomes a Bau.js store:

```js
const todos = bau.state(store.getState().todos);
store.subscribe(() => (todos.val = store.getState().todos));
```

The other way round, React reading a Bau.js state with `useSyncExternalStore`, is in [Running both](#running-both).

### Code splitting, Suspense and errors

```js
const Lazy = lazy(context);
Lazy({ getModule: () => import("./ui/pageSettings"), props });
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

Bau.js has nothing to interrupt: a change of state updates only the elements that read it, and the changes of a task are applied together, in the next animation frame. Each use has its own way:

- **An update that is not urgent**: usually there is nothing to do, the update is small. When it is heavy, like filtering a long list on each keystroke, postpone the heavy state instead of marking it. The input is painted at once, the list when the typing pauses; this is also what `useDeferredValue` is for:

```js
const query = bau.state("");
const results = bau.state(items);
let timer;

input({
  value: query,
  oninput: (event) => {
    query.val = event.target.value;
    clearTimeout(timer);
    timer = setTimeout(() => (results.val = filter(items, query.val)), 150);
  },
});
() => ul(results.val.map((item) => li(item)));
```

- **`isPending`**: a state set around the work:

```js
const pending = bau.state(false);

const save = async () => {
  pending.val = true;
  try {
    await api.save();
  } finally {
    pending.val = false;
  }
};

button({ disabled: pending, onclick: save }, () => (pending.val ? "Saving…" : "Save"));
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
// React 19
function Thread() {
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
// Bau.js: the messages being sent are a state of their own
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
import { createRoot } from "react-dom/client";
import { createElement } from "react";

const ReactIsland = ({ Component, props }) => {
  let root;
  return div({
    bauMounted: ({ element }) => {
      root = createRoot(element);
      root.render(createElement(Component, props));
    },
    bauUnmounted: () => root.unmount(),
  });
};
```

A Bau.js component in a React page:

```jsx
function BauIsland({ render }) {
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
// Once per state: a subscribe function for React
const subscribable = (state) => {
  const listeners = new Set();
  bau.derive(() => {
    state.val;
    listeners.forEach((listener) => listener());
  });
  return (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
};

const subscribeCount = subscribable(stores.counter.count);
// In a React component
const count = useSyncExternalStore(subscribeCount, () => stores.counter.count.val);
```

To pass changing props from React to a Bau.js island, put them in a state set in a `useEffect`.

## Pitfalls

- **Reading `.val` in the body of a component** reads it once. Read it in a function: `span(() => count.val)`, or pass the state: `span(count)`.
- **`onClick`, `onChange`**: lower case, `onclick`, `oninput`.
- **`style` objects** are ignored: use a string.
- **The DOM is updated in the next frame**: a test, or code reading the layout, waits for it (`requestAnimationFrame`).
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
