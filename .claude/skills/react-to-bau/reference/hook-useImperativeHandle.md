# useImperativeHandle

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Props pass data down; sometimes a parent has to tell a child to do something, an action, not a
value. Giving the parent the child's DOM node exposes too much, and does not work for a component
that is not one element. `useImperativeHandle` gives the parent a small set of functions.

Used to:

- open and close a modal, show a toast;
- focus, clear or validate a custom input;
- play, pause, seek in a video player component;
- scroll a list to an item; reset a form.

## React and Bau.js

React gives the parent functions to drive a child, through a ref. In Bau.js, the factory returns
them with the component: here a toaster, created once in `main.js` and put on the context, for
every component.

```jsx
// React
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const Toaster = forwardRef(function Toaster(props, ref) {
  const [message, setMessage] = useState("");

  useImperativeHandle(ref, () => ({
    showToast: (text) => setMessage(text),
    hideToast: () => setMessage(""),
  }));

  return message ? <p role="status">{message}</p> : null;
});

export default function App() {
  const toasterRef = useRef(null);
  return (
    <div>
      <button onClick={() => toasterRef.current.showToast("Saved")}>
        Save
      </button>
      <button onClick={() => toasterRef.current.hideToast()}>Hide</button>
      <Toaster ref={toasterRef} />
    </div>
  );
}
```

```js
// Bau.js, ui/toaster.js
export default function toaster(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const message = bau.state("");

  // The component, and what useImperativeHandle gives the parent
  return {
    Toaster: () =>
      div(() => (message.val ? p({ role: "status" }, message.val) : div())),
    showToast: (text) => (message.val = text),
    hideToast: () => (message.val = ""),
  };
}
```

```js
// Bau.js, main.js
import { createContext } from "@grucloud/bau-ui/context";
import toaster from "./ui/toaster.js";
import app from "./ui/app.js";

const context = createContext({ config: {} });
context.toaster = toaster(context);

// The toaster next to the app: shown on every page
const { App } = app(context);
document
  .getElementById("app")
  .replaceChildren(App(), context.toaster.Toaster());
```

```js
// Bau.js, ui/app.js
export default function app(context) {
  const { bau, toaster } = context;
  const { showToast, hideToast } = toaster;
  const { div, button } = bau.tags;

  function App() {
    return div(
      button({ onclick: () => showToast("Saved") }, "Save"),
      button({ onclick: () => hideToast() }, "Hide"),
    );
  }

  return { App };
}
```

- The toaster's state, markup and CSS stay in its file; the others only see `showToast` and
  `hideToast`.
- Any component can show a toast, not only the parent holding a ref: the toaster is on the context,
  `context.toaster`.
- A component with a view of its own returns it with its control:
  `const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context)`. The control holds
  functions and states (`isAtEnd`, to render from); nothing is attached to the element. One factory
  call per instance driven.
- A native API stays on the element: the parent keeps the `<dialog>` it created and calls
  `showModal()`. bau-ui's `modal` returns its control instead: `const { Modal, open, close } =
  modal(context)`.
