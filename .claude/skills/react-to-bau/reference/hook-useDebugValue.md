# useDebugValue

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A custom hook shows in React DevTools as the hooks it calls, a list of anonymous values.
`useDebugValue` gives it a label, read in DevTools while debugging.

Used to:

- label a custom hook in DevTools: `useOnlineStatus` shows "Online" or "Offline";
- format a value only when DevTools reads it, with its second argument.

## React and Bau.js

Bau.js has no DevTools of its own: a state is an object, seen in the browser's debugger. Its
`name` option labels it there, and `onUpdate` is called on each assignment, `.val = value`, to
log the changes.

```jsx
// React
import { useDebugValue, useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function useOnlineStatus() {
  const isOnline = useSyncExternalStore(subscribe, () => navigator.onLine);
  // Shown next to the hook in React DevTools
  useDebugValue(isOnline ? "Online" : "Offline");
  return isOnline;
}
```

```js
// Bau.js, stores/onlineStore.js
export default function onlineStore({ bau, window }) {
  const online = bau.state(window.navigator.onLine, {
    // The label of the state, in the debugger
    name: "online",
    // Called on each assignment, while debugging
    onUpdate: (previous, value) =>
      console.debug("online:", previous, "→", value),
  });
  window.addEventListener("online", () => (online.val = true));
  window.addEventListener("offline", () => (online.val = false));
  return { online };
}
```

- `name` labels the state: `stores.online.online.name` is `"online"`, seen when the state is
  inspected.
- `onUpdate(previous, value)` is called on each `.val =`, even with the same value; a change made in
  place, `list.val.push(item)`, does not call it.
- To watch a value change while debugging: `bau.derive(() => console.log("online", online.val))`;
  see [hook-useEffect.md](hook-useEffect.md).
