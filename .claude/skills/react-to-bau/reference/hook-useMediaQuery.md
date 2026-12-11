# useMediaQuery

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md), custom
hooks: [custom-hooks.md](custom-hooks.md).

## The problem

Some layouts change in JavaScript, not only in CSS: a drawer on a phone, a sidebar on a desktop; a
chart drawn for the color scheme. `useMediaQuery`, a custom hook, says whether a media query
matches, and renders again when it changes.

Used to:

- render a different component on small screens: a drawer instead of a sidebar;
- follow `prefers-color-scheme` or `prefers-reduced-motion` in code;
- load a lighter version of a heavy part on mobile.

## React and Bau.js

React subscribes to the `MediaQueryList` in a `useEffect` and keeps its `matches` in a state. In
Bau.js, a function makes the state and listens to the list, once: the browser keeps it up to date
for as long as the page lives, so no cleanup is needed. Call it at module level or in a factory.

```jsx
// React, hooks/useMediaQuery.js
import { useEffect, useState } from "react";

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const list = matchMedia(query);
    const onChange = () => setMatches(list.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}
```

```jsx
// React, Layout.jsx
import { useMediaQuery } from "./hooks/useMediaQuery";

export default function Layout({ children }) {
  const isMobile = useMediaQuery("(max-width: 640px)");
  return isMobile ? <main>{children}</main> : <aside>{children}</aside>;
}
```

```js
// Bau.js, utils/mediaQueryState.js
// Whether the media query matches, kept up to date by the browser
export const mediaQueryState = ({ bau, window }, { query }) => {
  const list = window.matchMedia(query);
  const matches = bau.state(list.matches);
  list.addEventListener("change", () => (matches.val = list.matches));
  return matches;
};
```

```js
// Bau.js, ui/layout.js
import { mediaQueryState } from "../utils/mediaQueryState.js";

export default function layout(context) {
  const { bau } = context;
  const { div, main, aside } = bau.tags;
  // In the factory: one listener for all the layouts
  const isMobile = mediaQueryState(context, { query: "(max-width: 640px)" });

  function Layout(...children) {
    // The component returns an element; its content follows the query
    return div(() => (isMobile.val ? main(children) : aside(children)));
  }

  return { Layout };
}
```

- Most of the time CSS alone does it: a `@media` rule in the `css` of the component, no state, no
  JavaScript.
- A query used across the app, `isMobile`, goes on the context or in a store, created once in
  `main.js`.
