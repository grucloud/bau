# External stores

useSyncExternalStore: the online status, a media query, Redux. Part of the [React to Bau.js
skill](../SKILL.md).

## useSyncExternalStore

`useSyncExternalStore` reads a value from outside React that can change: the online status, a media
query, the size of the window, a store like Redux or Zustand. React calls `subscribe` to listen to
it and `getSnapshot` to read it, and renders again when it changes.

In Bau.js, the value is a state set by the source's events; a function reading it renders again on
its own. The online status of react.dev, both ways:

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
      () => (online.val ? "✅ Online" : "❌ Disconnected"),
    );
  };
}
```

- `subscribe` is the listeners added in `bauMounted`, its cleanup `bauUnmounted`.
- `getSnapshot` is the `online` state; `update()` in `bauMounted` reads the value again, in case it
  changed before.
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
      () => (isMobile.val ? "📱 Mobile" : "🖥️ Desktop"),
    );
  };
}
```

When only the style changes, a CSS `@media` rule is enough, with no JavaScript: a media query in
JavaScript is for what is rendered, like a menu replaced by a drawer.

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

  return function TodoCount() {
    return p(() => `${todos.val.length} todos`);
  };
}
```

The other way round, React reading a Bau.js state with `useSyncExternalStore`, is in [Running
both](running-both.md).
