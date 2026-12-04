# Explicit dependencies: bau.bind

`bau.bind` renders an element from a list of states given explicitly, `deps`. When one of them
changes, `render` runs again and its result replaces the previous element.

`render` receives `{ element }`, the element rendered previously, and returns a function. That
function receives the values of the states of `deps`, in the same order, and returns the new
element, or a string.

```js
const loadingState = bau.state(true);

const Loading = () =>
  bau.bind({
    deps: [loadingState],
    render: () => (loading) => (loading ? "Loading..." : ""),
  });
```

Later on, when the state changes:

```js
loadingState.val = false;
```

`render` runs again and the view shows the new value.

## bau.bind or a reactive function?

A [reactive function](reactivity.md#reactive-function) does the same, and records the states it
reads by itself:

```js
const Loading = () => () => (loadingState.val ? "Loading..." : "");
```

Use `bau.bind` when the dependencies must be exactly the states listed: a state read in `render`
but not listed in `deps` does not make it run again.

```js
const Page = () =>
  bau.bind({
    deps: [loadingState],
    // Runs again when loadingState changes, not when userState changes
    render: () => (loading) =>
      loading ? "Loading..." : Profile(userState.val),
  });
```

A typical case: the content of a dialog, rendered from an object taken from a store. Read in a
reactive function, every property of that object subscribes the dialog to the store, and a change
of the store renders the dialog again, losing the focus. With `bau.bind`, the dialog depends on
its own state only.
