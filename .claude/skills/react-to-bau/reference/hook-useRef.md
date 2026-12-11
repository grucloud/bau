# useRef

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

React creates and updates the DOM: a component has no element to call a method on. Some things need
the element itself: focus, scroll, measure, play a video. A component also needs values kept between
renders that are not shown, where a state would render again for nothing.

Used to:

- focus a field, select its text, scroll an element into view;
- play, pause, seek a `<video>` or `<audio>`; open a `<dialog>`;
- give a DOM node to a library that is not React: a chart, a map, an editor;
- keep a timer id, the previous value of a prop, a flag, the last callback.

## React and Bau.js

A reference to an element, or a value kept between renders without rendering again. In Bau.js, a
component does not keep its own element: a handler gets the elements from its event. A value that
is not rendered is a plain variable.

## An element, from an event

```jsx
// React
import { useRef } from "react";

export default function SearchBox() {
  const inputRef = useRef(null);
  return (
    <div>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}
```

```js
// Bau.js, ui/searchBox.js
export default function searchBox(context) {
  const { bau } = context;
  const { form, input, button } = bau.tags;

  // The field, by its name, from the form of the button
  const focus = (event) => event.currentTarget.form.elements.query.focus();

  function SearchBox() {
    return form(
      { role: "search", onsubmit: (event) => event.preventDefault() },
      input({ name: "query", placeholder: "Search" }),
      button({ type: "button", onclick: focus }, "Focus"),
    );
  }

  return { SearchBox };
}
```

- A handler gets what it needs from its event: `event.currentTarget`, its `form` and the fields by
  name in `form.elements`, `closest("dialog")`. No ref, no element in a variable.
- A `label({ for: "query" }, "Search")` focuses its input when clicked, without code.
- Focus on mount, `useEffect(() => ref.current.focus(), [])`, is `autofocus: true` on the field, or
  `bauMounted: ({ element }) => element.focus()`.
- To measure an element: `bauMounted`, see [hook-useLayoutEffect.md](hook-useLayoutEffect.md).

## The element of a child, to call its API

A parent may keep the element of a child it creates, to call its API, like `showModal()` on a
`<dialog>`:

```jsx
// React
import { useRef } from "react";

export default function Help() {
  const dialogRef = useRef(null);
  return (
    <div>
      <button onClick={() => dialogRef.current.showModal()}>Help</button>
      <dialog ref={dialogRef}>
        <form method="dialog">
          <p>Press Escape or Close.</p>
          <button>Close</button>
        </form>
      </dialog>
    </div>
  );
}
```

```js
// Bau.js, ui/help.js
export default function help(context) {
  const { bau } = context;
  const { div, button, dialog, form, p } = bau.tags;

  function Help() {
    // Created here, kept to open it
    const helpDialog = dialog(
      form({ method: "dialog" }, p("Press Escape or Close."), button("Close")),
    );
    return div(
      button({ onclick: () => helpDialog.showModal() }, "Help"),
      helpDialog,
    );
  }

  return { Help };
}
```

The dialog is created in the component function: one per `Help` element. A form with
`method: "dialog"` closes its dialog when submitted.

## A value that is not rendered

A timer id, the previous value, a counter of calls: React keeps it in a ref so that changing it does
not render again. In Bau.js, nothing renders again: it is a `let` in the factory.

```jsx
// React
import { useRef, useState } from "react";

export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  };
  const stop = () => clearInterval(intervalRef.current);

  return (
    <div>
      <span>{seconds} s</span>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
```

```js
// Bau.js, ui/stopwatch.js
export default function stopwatch(context) {
  const { bau } = context;
  const { div, span, button } = bau.tags;
  const seconds = bau.state(0);
  // Not rendered: a plain variable
  let interval;

  const start = () => {
    clearInterval(interval);
    interval = setInterval(() => seconds.val++, 1000);
  };
  const stop = () => clearInterval(interval);

  function Stopwatch() {
    return div(
      span(seconds, " s"),
      button({ onclick: start }, "Start"),
      button({ onclick: stop }, "Stop"),
    );
  }

  return { Stopwatch };
}
```

`intervalRef.current` is `interval`. A value rendered is a state: `seconds`.

## forwardRef

React passes a ref down to the element of a child with `forwardRef`. In Bau.js, a component returns
its element: the parent that creates it holds it.

```jsx
// React
import { forwardRef, useRef } from "react";

const TextInput = forwardRef(function TextInput(props, ref) {
  return <input {...props} ref={ref} className="text-input" />;
});

export default function NameForm() {
  const inputRef = useRef(null);
  return (
    <div>
      <TextInput ref={inputRef} placeholder="Name" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}
```

```js
// Bau.js, ui/textInput.js
export default function textInput(context) {
  const { bau } = context;
  const { input } = bau.tags;

  function TextInput(props) {
    return input({ ...props, class: "text-input" });
  }

  return { TextInput };
}
```

```js
// Bau.js, ui/nameForm.js
import textInput from "./textInput";

export default function nameForm(context) {
  const { bau } = context;
  const { div, button } = bau.tags;
  const { TextInput } = textInput(context);

  function NameForm() {
    // The element returned by TextInput: no forwardRef
    const nameInput = TextInput({ placeholder: "Name" });
    return div(
      nameInput,
      button({ onclick: () => nameInput.focus() }, "Focus"),
    );
  }

  return { NameForm };
}
```

In a form, the parent does not even keep it: `TextInput({ name: "name" })`, then
`event.currentTarget.form.elements.name.focus()`, as in
[the first example](#an-element-from-an-event).

To give the parent functions that drive a child, see
[hook-useImperativeHandle.md](hook-useImperativeHandle.md).
