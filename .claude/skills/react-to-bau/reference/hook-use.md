# use

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Data loaded asynchronously takes an effect and states to read in a component: loading, value, error.
`use` reads a promise while rendering: the component waits, `Suspense` shows a fallback, an error
boundary shows the error. It also reads a context, even in a condition.

Used to:

- data loaded by a server component or a router loader, given as a promise;
- a request started early, before the component renders, read where it is shown;
- a context read in a condition or a loop, where `useContext` cannot be called.

## React and Bau.js

React 19's `use(promise)` reads the value of a promise while rendering: the component suspends,
the nearest `Suspense` shows its fallback until the promise resolves, an error boundary shows its
error. In Bau.js, the component shows a loading text, and `.then()` sets a state.

```jsx
// React
import { Suspense, use } from "react";

function Message({ messagePromise }) {
  const message = use(messagePromise);
  return <p>{message}</p>;
}

export default function App({ messagePromise }) {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Message messagePromise={messagePromise} />
    </Suspense>
  );
}
```

```js
// Bau.js, ui/message.js
export default function message(context) {
  const { bau } = context;
  const { div, p } = bau.tags;
  const text = bau.state(undefined);
  const error = bau.state(undefined);

  function Message({ messagePromise }) {
    text.val = undefined;
    error.val = undefined;
    messagePromise
      .then((value) => (text.val = value))
      .catch((e) => (error.val = e.message));

    return div(() =>
      error.val ? p({ role: "alert" }, error.val) : p(text.val ?? "Loading…"),
    );
  }

  return { Message };
}
```

- The fallback of `Suspense` is the text shown until the state is set.
- There is no error boundary: the error is caught on the promise, and shown from a state.
- The states are in the factory: they are reset first, or a new promise would show the value of the
  previous one while loading. The same as fetching data, see
  [hook-useEffect.md](hook-useEffect.md#fetch-data).
- `use(SomeContext)`, reading a context, is `useContext`: see
  [hook-useContext.md](hook-useContext.md).
