# Custom hooks

Part of the [React to Bau.js skill](../SKILL.md); the hooks of React: [hooks.md](hooks.md).

## The problem

Most of the logic of a React app lives in custom hooks: `useFetch`, `useLocalStorage`,
`useDebounce`, `useMediaQuery`, `useInterval`, `useOnClickOutside`. A custom hook is a function
calling other hooks, run again on every render, its state kept by React between renders.

## React and Bau.js

A custom hook becomes a plain function that creates states and returns them, with the functions
that change them. It is not run again: call it once, where its states must live.

- **In the factory**: one state for all the instances of the component, or for the whole app when
  the factory is created once. This is where a `bau.derive` goes: a derive is never unsubscribed.
- **In the component function**: one state per instance. No `bau.derive` there; read the states in
  reactive functions of the DOM instead.
- **In a store**, on `context.stores`: shared by several components, see the
  [bau skill](../../bau/reference/stores.md).

What a `useEffect` cleanup did is done by `bauUnmounted`, on the element that needs it. A hook
living as long as the app needs no cleanup.

Its arguments are the context, then one object: `debouncedState(context, { source, delay })`, not
several positional parameters. Name the function after what it returns, not `useX`: `persistedState`, `mediaQueryState`,
`debouncedState`. A `use` prefix suggests rules of hooks that do not apply.

## The common ones

Each in a file of its own, the React hook then its Bau.js way:

- [useFetch](hook-useFetch.md): data loaded from a URL, with its loading and error states.
- [useLocalStorage](hook-useLocalStorage.md): a state saved in the browser, kept across reloads.
- [useDebounce](hook-useDebounce.md): a value that follows another once it stops changing.
- [useMediaQuery](hook-useMediaQuery.md): whether a media query matches, kept up to date.
- [useOnClickOutside](hook-useOnClickOutside.md): a handler called on a click outside an element.

## useInterval, useEventListener: subscriptions tied to an element

```jsx
// React
import { useEffect, useState } from "react";

export function useInterval(callback, delay) {
  useEffect(() => {
    const id = setInterval(callback, delay);
    return () => clearInterval(id);
  }, [callback, delay]);
}

export default function Clock() {
  const [now, setNow] = useState(new Date());
  useInterval(() => setNow(new Date()), 1000);
  return <time>{now.toLocaleTimeString()}</time>;
}
```

```js
// Bau.js, ui/clock.js
export default function clock(context) {
  const { bau } = context;
  const { time } = bau.tags;

  function Clock() {
    const now = bau.state(new Date());
    let timer;
    return time(
      {
        // Started when shown, stopped when removed
        bauMounted: () => {
          timer = setInterval(() => (now.val = new Date()), 1000);
        },
        bauUnmounted: () => clearInterval(timer),
      },
      () => now.val.toLocaleTimeString(),
    );
  }

  return { Clock };
}
```

A listener on `window` or `document` for one element, as in `useKeyPress`, is added the same way in
`bauMounted` and removed in `bauUnmounted`: see [hook-useOnClickOutside.md](hook-useOnClickOutside.md). Before writing one, check whether
the browser does it: a `popover` or a `<dialog>` already closes on Escape and on a click outside.

## Checklist

1. Each custom hook is a function returning states and the functions that change them.
2. It is called in the factory, the component function or a store, depending on who shares it.
3. Every `bau.derive` it creates runs in a factory, a store or at module level.
4. Each `useEffect` cleanup became a `bauUnmounted`, or is not needed because it lives as long as
   the app.
