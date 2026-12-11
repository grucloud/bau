# useSyncExternalStore

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Some data lives outside React and can change at any time: a browser API, a store library. Read while
rendering, it can be out of date, or differ between two components rendered in the same update.
`useSyncExternalStore` subscribes to it, and renders again when it changes.

Used to:

- the online status, a media query, the size of the window;
- the location and the history, in a router;
- a store library: Redux, Zustand, MobX;
- `localStorage` changed by another tab.

## React and Bau.js

React calls `subscribe` to listen to the source and `getSnapshot` to read it, and renders again when
it changes. In Bau.js, the value is a state set by the source's events; a function reading it
renders again on its own.

## The online status

The example of react.dev, both ways:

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

```js
// Bau.js, ui/statusBar.js
export default function statusBar(context) {
  const { bau, window } = context;
  const { h1 } = bau.tags;
  const online = bau.state(window.navigator.onLine);
  const update = () => (online.val = window.navigator.onLine);

  function StatusBar() {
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
      () => (online.val ? "✅ Online" : "❌ Disconnected"),
    );
  }

  return { StatusBar };
}
```

- `subscribe` is the listeners added in `bauMounted`, its cleanup `bauUnmounted`.
- `getSnapshot` is the `online` state; `update()` in `bauMounted` reads the value again, in case it
  changed before.
- Rendering again on a change is the function reading `online.val`.

## A media query

The same, with the `change` event of `matchMedia`:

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

  function Layout() {
    return p(
      {
        bauMounted: () => {
          update();
          query.addEventListener("change", update);
        },
        bauUnmounted: () => query.removeEventListener("change", update),
      },
      () => (isMobile.val ? "📱 Mobile" : "🖥️ Desktop"),
    );
  }

  return { Layout };
}
```

When only the style changes, a CSS `@media` rule is enough, with no JavaScript: a media query in
JavaScript is for what is rendered, like a menu replaced by a drawer.

## A source read by many components: a store

A source read by many components is listened to once, for the whole app, in a store. In React, each
component using the hook subscribes:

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
function useOnlineStatus() {
  return useSyncExternalStore(subscribe, () => navigator.onLine);
}

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}

function SaveButton() {
  const isOnline = useOnlineStatus();
  return (
    <button disabled={!isOnline}>
      {isOnline ? "Save progress" : "Reconnecting…"}
    </button>
  );
}

export default function App() {
  return (
    <div>
      <StatusBar />
      <SaveButton />
    </div>
  );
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
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import onlineStore from "./stores/onlineStore.js";
import statusBar from "./ui/statusBar.js";
import saveButton from "./ui/saveButton.js";

const context = createContext({ config: {} });
// Listened once, before the factories
context.stores = { online: onlineStore(context) };

const { StatusBar } = statusBar(context);
const { SaveButton } = saveButton(context);
document.getElementById("app").replaceChildren(StatusBar(), SaveButton());
```

```js
// Bau.js, ui/statusBar.js
export default function statusBar(context) {
  const { bau, stores } = context;
  const { h1 } = bau.tags;
  const { online } = stores.online;

  function StatusBar() {
    return h1(() => (online.val ? "✅ Online" : "❌ Disconnected"));
  }

  return { StatusBar };
}
```

```js
// Bau.js, ui/saveButton.js
export default function saveButton(context) {
  const { bau, stores } = context;
  const { button } = bau.tags;
  const { online } = stores.online;

  function SaveButton() {
    return button({ disabled: () => !online.val }, () =>
      online.val ? "Save progress" : "Reconnecting…",
    );
  }

  return { SaveButton };
}
```

- `useOnlineStatus` is the store: the listeners are added once, when it is created, not once per
  component.
- The components read `stores.online`: when the status changes, only the text and the `disabled` of
  the button are updated.

## A store library: Redux, Zustand

During the migration, Bau.js components read a Redux or Zustand store the same way, until it becomes
a Bau.js store:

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

  function TodoCount() {
    return p(() => todos.val.length, " todos");
  }

  return { TodoCount };
}
```

The other way round, React reading a Bau.js state with `useSyncExternalStore`, is in [Running
both](running-both.md).
