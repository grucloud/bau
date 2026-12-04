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

A value from outside React that can change: here, the online status.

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

Bau.js: to convert. Until then, see [external-stores.md](external-stores.md#usesyncexternalstore).
