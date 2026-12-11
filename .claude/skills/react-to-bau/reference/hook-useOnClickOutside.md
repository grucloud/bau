# useOnClickOutside

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md), custom
hooks: [custom-hooks.md](custom-hooks.md).

## The problem

A menu, a popover or an inline editor closes when the user clicks elsewhere. `useOnClickOutside`, a
custom hook, listens to the clicks on the document, and calls a handler when the click is outside an
element given by a ref.

Used to:

- close a dropdown menu, a popover, a date picker;
- leave the edit mode of a cell or a title;
- dismiss a panel that is not a modal.

## React and Bau.js

React needs a ref to the element and a `useEffect` adding the listener to `document`, removed in its
cleanup. In Bau.js, the element is given by `bauMounted`: the listener is added there and removed in
`bauUnmounted`, on the element itself, no ref.

First check whether the browser does it: an element with the `popover` attribute, opened by a button
with `popovertarget`, closes on a click outside and on Escape, and gives the focus back to its
button. bau-ui's `popover` and `dropdownMenu` use it.

```jsx
// React, hooks/useOnClickOutside.js
import { useEffect } from "react";

export function useOnClickOutside(ref, handler) {
  useEffect(() => {
    const onPointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) handler(event);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [ref, handler]);
}
```

```jsx
// React, Menu.jsx
import { useRef, useState } from "react";
import { useOnClickOutside } from "./hooks/useOnClickOutside";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setOpen(false));
  return (
    <div ref={ref}>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        Options
      </button>
      {open && (
        <ul>
          <li>Rename</li>
          <li>Delete</li>
        </ul>
      )}
    </div>
  );
}
```

```js
// Bau.js, utils/onClickOutside.js
// Props calling handler on a pointer down outside the element, while it is in
// the document
export const onClickOutside = ({ window }, { handler }) => {
  let onPointerDown;
  return {
    bauMounted: ({ element }) => {
      onPointerDown = (event) =>
        !element.contains(event.target) && handler(event);
      window.document.addEventListener("pointerdown", onPointerDown);
    },
    bauUnmounted: () =>
      window.document.removeEventListener("pointerdown", onPointerDown),
  };
};
```

```js
// Bau.js, ui/menu.js
import { onClickOutside } from "../utils/onClickOutside.js";

export default function menu(context) {
  const { bau } = context;
  const { div, button, ul, li } = bau.tags;

  function Menu() {
    const open = bau.state(false);
    return div(
      // The props of the hook spread on the element it watches
      onClickOutside(context, { handler: () => (open.val = false) }),
      button(
        {
          "aria-expanded": () => String(open.val),
          onclick: () => (open.val = !open.val),
        },
        "Options",
      ),
      () => (open.val ? ul(li("Rename"), li("Delete")) : div()),
    );
  }

  return { Menu };
}
```

The same menu with the browser's popover, no listener at all:

```js
// Bau.js, ui/menu.js
let lastId = 0;

export default function menu(context) {
  const { bau } = context;
  const { div, button, ul, li } = bau.tags;

  function Menu() {
    const id = `menu-${++lastId}`;
    return div(
      button({ popovertarget: id }, "Options"),
      ul({ id, popover: "auto" }, li("Rename"), li("Delete")),
    );
  }

  return { Menu };
}
```

- The hook returns props, `bauMounted` and `bauUnmounted`: when the element has other props, spread
  them in, `div({ class: "menu", ...onClickOutside(context, { handler: close }) })`.
- `pointerdown` rather than `click`: the menu closes before a click elsewhere runs, and a drag that
  starts inside and ends outside does not close it.
- Close on Escape too, with an `onkeydown` on the element, and give the focus back to the button.
