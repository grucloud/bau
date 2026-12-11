# useLayoutEffect

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

`useEffect` runs after the paint: code that measures an element and renders again from its size
shows the first render for a frame, a flicker. `useLayoutEffect` runs after the DOM is updated,
before the paint: what it renders is shown at once.

Used to:

- place a tooltip, a popover, a menu from the size and position of an element;
- grow a textarea to its content;
- keep a chat scrolled to the bottom, or restore a scroll position;
- read positions before an animation, to animate from them.

## React and Bau.js

`useLayoutEffect` runs once React has updated the DOM, before the browser paints: to measure an
element and render from its size, without showing the first render for a frame. `bauMounted` is
called at the same moment: in the frame the element is added to the document, before the paint. A
state set there is applied before the paint too.

## Measure an element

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

  function Measure() {
    return div(
      {
        style: "width: 200px",
        // The element is in the document, its size known; not painted yet
        bauMounted: ({ element }) =>
          (width.val = element.getBoundingClientRect().width),
      },
      "Width: ",
      width,
      "px",
    );
  }

  return { Measure };
}
```

- `bauMounted` receives the element: no ref. It runs once, when the element is added to the
  document.
- The text shows `Width: 200px` at the first paint: the `0` is never seen, as with
  `useLayoutEffect`.
- A `useEffect`, run after the paint, is a `bauMounted` too: the paint waits for it, keep it short.
  Long work in it can start a timer or a request.

## Measure again when the size changes

`useLayoutEffect` with dependencies measures again after a render; the size of an element also
changes with the window, a font, the content. A `ResizeObserver` follows it, in React and in Bau.js:

```jsx
// React
import { useLayoutEffect, useRef, useState } from "react";

export default function ElementWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.round(entry.contentRect.width)),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>Width: {width}px</div>;
}
```

```js
// Bau.js, ui/elementWidth.js
export default function elementWidth(context) {
  const { bau, window } = context;
  const { div } = bau.tags;
  const width = bau.state(0);
  const observer = new window.ResizeObserver(
    ([entry]) => (width.val = Math.round(entry.contentRect.width)),
  );

  function ElementWidth() {
    return div(
      {
        bauMounted: ({ element }) => observer.observe(element),
        bauUnmounted: ({ element }) => observer.unobserve(element),
      },
      "Width: ",
      width,
      "px",
    );
  }

  return { ElementWidth };
}
```

- The observer is created once, in the factory; `bauMounted` observes the element,
  `bauUnmounted` stops.
- A `ResizeObserver` calls back before the paint, after the layout: the width shown is the one
  painted.
