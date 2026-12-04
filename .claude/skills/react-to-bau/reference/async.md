# Loading, portals and React 18/19

lazy and Suspense, portals, the React 18 and 19 APIs, transitions, useOptimistic. Part of the [React
to Bau.js skill](../SKILL.md).

## Code splitting, Suspense and errors

```jsx
// React
import { lazy, Suspense } from "react";

const PageSettings = lazy(() => import("./PageSettings"));

export default function Settings(props) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <PageSettings {...props} />
    </Suspense>
  );
}
```

```js
// Bau.js, ui/settings.js
import lazy from "@grucloud/bau-ui/lazy";

export default function settings(context) {
  const Lazy = lazy(context);

  return function Settings(props) {
    // Calls pageSettings(context)(props) once loaded
    return Lazy({ getModule: () => import("./pageSettings"), props });
  };
}
```

`Lazy` shows a spinner while the module loads, then `module.default(context)(props)`, or an alert if
it fails; `loading` and `error` replace them. There is no error boundary: an error thrown while
rendering is not caught by a parent. Catch errors where they can happen: loading data, parsing
input.

## Portals, modals and popovers

`createPortal` is mostly used to render a modal or a menu above the page. The browser does it: a
`<dialog>` opened with `showModal()`, or an element with the `popover` attribute, are in the top
layer. bau-ui's `modal` and `popover` are `<dialog>` elements opened with `showModal()`. A
`<dialog>` closes on Escape; a form inside it with `method: "dialog"` closes it on submit.

## React 18 and 19 APIs

- `startTransition`, `useTransition`, `useDeferredValue`: see below.
- Actions, `useActionState`, `useFormStatus`: `onsubmit` reads the fields, sets a `pending` state,
  awaits the request, sets an `error` state.
- `useOptimistic`: show the change before the server answers, in a state, and take it back when the
  answer comes; see below.
- `use(promise)`: `.then()` setting a state, as for data fetching.
- `StrictMode`: nothing to migrate.
- Server components and server-side rendering: [bau-astro](../../../../bau-astro), experimental,
  renders Bau.js components in Astro; there is no hydration, the browser renders them again. A
  static page can be rendered with Bau.js in Node, in a happy-dom or jsdom window:
  `Bau({ window })`.

## startTransition, useTransition, useDeferredValue

`startTransition` marks an update as not urgent: React's renderer can interrupt it to handle a
keystroke first, and keeps the old screen until the new one is ready. React needs it because an
update calls whole components again and compares their results, which can take a while.
`useTransition` also gives `isPending`, and in an action, a state set after an `await` is wrapped in
`startTransition`.

Bau.js has nothing to interrupt: a change of state updates only the elements that read it, and the
changes of a task are applied together, once it is done, before the next paint. Each use has its own
way:

- **An update that is not urgent**: usually there is nothing to do, the update is small. When it is
  heavy, like filtering a long list on each keystroke, postpone the heavy state instead of marking
  it. The input is painted at once, the list when the typing pauses; this is also what
  `useDeferredValue` is for:

```jsx
// React
import { useDeferredValue, useMemo, useState } from "react";

const items = ["apple", "apricot", "banana", "cherry"];

export default function Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(
    () => items.filter((item) => item.includes(deferredQuery)),
    [deferredQuery],
  );

  return (
    <div>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

```js
// Bau.js, ui/search.js
const items = ["apple", "apricot", "banana", "cherry"];

export default function search(context) {
  const { bau } = context;
  const { div, input, ul, li } = bau.tags;
  const query = bau.state("");
  // The heavy state: set when the typing pauses
  const results = bau.state(items);
  let timer;

  const oninput = (event) => {
    query.val = event.target.value;
    clearTimeout(timer);
    timer = setTimeout(
      () => (results.val = items.filter((item) => item.includes(query.val))),
      150,
    );
  };

  return function Search() {
    return div(input({ value: query, oninput }), () =>
      ul(results.val.map((item) => li(item))),
    );
  };
}
```

- **`isPending`**: a state set around the work:

```jsx
// React
import { useTransition } from "react";

const saveData = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function SaveButton() {
  const [isPending, startTransition] = useTransition();
  const save = () => startTransition(async () => await saveData());

  return (
    <button disabled={isPending} onClick={save}>
      {isPending ? "Saving…" : "Save"}
    </button>
  );
}
```

```js
// Bau.js, ui/saveButton.js
const saveData = () => new Promise((resolve) => setTimeout(resolve, 1000));

export default function saveButton(context) {
  const { bau } = context;
  const { button } = bau.tags;
  const pending = bau.state(false);

  const save = async () => {
    pending.val = true;
    try {
      await saveData();
    } finally {
      pending.val = false;
    }
  };

  return function SaveButton() {
    return button({ disabled: pending, onclick: save }, () =>
      pending.val ? "Saving…" : "Save",
    );
  };
}
```

- **In an action**: nothing to wrap. `startTransition(() => setMessages(...))` is
  `messages.val.push(...)`, as in the useOptimistic example below.

A limit: React can spread a long render over several frames, Bau.js cannot. An update creating
thousands of elements, like 10,000 rows, holds the page for that frame either way: show fewer rows,
with pagination or a virtual list, or render them in parts over several frames. For lists that
change, `bau.loop` with a key updates only the rows concerned.

## useOptimistic

An optimistic update shows the result of an action before the server confirms it, so the page
answers at once instead of waiting for the network. It is used when the action almost always
succeeds and its result is known in advance:

- sending a message in a chat or a comment thread: shown at once, marked as being sent;
- a like, a star, a vote: the counter changes on click;
- checking a todo, renaming an item, moving a card between columns;
- adding an item to a cart or a list.

If the server refuses the action, the change is taken back and an error is shown. It is not for
actions whose result the client cannot guess, like a payment or a search, nor where showing a wrong
state for a moment would mislead.

React 19's `useOptimistic` keeps an optimistic copy of a state while an action runs, and drops it
when the action ends. In the example below, a message is shown at once, marked as being sent, then
replaced by the message sent, or removed if sending failed. The Bau.js version runs in
[examples/optimistic-messages](../../../../examples/optimistic-messages), with a mock server.

```jsx
// React
import { startTransition, useOptimistic, useState } from "react";
import deliverMessage from "./deliverMessage";

export default function Thread() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, text) => [...state, { text, sending: true }],
  );

  async function sendMessage(formData) {
    const text = formData.get("message");
    addOptimisticMessage(text);
    setError("");
    try {
      const sent = await deliverMessage(text);
      startTransition(() => setMessages((messages) => [...messages, sent]));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div>
      <ul>
        {optimisticMessages.map((message, index) => (
          <li key={index}>
            {message.text}
            {message.sending && <small> (Sending...)</small>}
          </li>
        ))}
      </ul>
      {error && <p className="error">{error}</p>}
      <form action={sendMessage}>
        <input name="message" />
        <button>Send</button>
      </form>
    </div>
  );
}
```

```js
// Bau.js, ui/thread.js
import deliverMessage from "./deliverMessage";

// The messages being sent are a state of their own
export default function thread(context) {
  const { bau } = context;
  const { div, ul, li, small, p, form, input, button } = bau.tags;
  const messages = bau.state([]);
  const sending = bau.state([]);
  const error = bau.state("");
  let lastId = 0;

  const onsubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = form.elements.message.value;
    form.reset();
    // Shown before the server answers
    const id = ++lastId;
    sending.val.push({ id, text });
    error.val = "";
    try {
      messages.val.push(await deliverMessage(text));
    } catch (e) {
      error.val = e.message;
    } finally {
      // Sent or not, it is no longer being sent
      sending.val = sending.val.filter((message) => message.id !== id);
    }
  };

  return function Thread() {
    return div(
      () =>
        ul(
          messages.val.map(({ text }) => li(text)),
          sending.val.map(({ text }) => li(text, small(" (Sending...)"))),
        ),
      () => (error.val ? p({ class: "error" }, error.val) : div()),
      form({ onsubmit }, input({ name: "message" }), button("Send")),
    );
  };
}
```

React derives the optimistic list from the real one until the action ends. Bau.js keeps the two
lists apart, `messages` and `sending`, and shows both. The message being sent is found by an id, not
by the object: read from a state, it is a proxy, not the object pushed.
