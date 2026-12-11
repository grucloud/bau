# useTransition

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

Some updates are heavy, like rendering a long list or a new page, and freeze the page: typing and
clicks wait for them. `useTransition` marks them as not urgent: React keeps the page responsive,
shows the old screen until the new one is ready, and gives `isPending` to show it is working.

Used to:

- switch between tabs or pages with heavy content;
- apply a filter or a sort to a large set of data;
- navigate in a router, keeping the current page until the next one is ready;
- run an action and show that it is pending.

## React and Bau.js

`startTransition` marks an update as not urgent: React's renderer can interrupt it to handle a
keystroke first, and keeps the old screen until the new one is ready. React needs it because an
update calls whole components again and compares their results, which can take a while.
`useTransition` also gives `isPending`, and in an action, a state set after an `await` is wrapped in
`startTransition`.

Bau.js has nothing to interrupt: a change of state updates only the elements that read it, and the
changes of a task are applied together, once it is done, before the next paint. Each use has its own
way:

## An update that is not urgent

Usually there is nothing to do, the update is small. When it is heavy, postpone the heavy state
instead of marking it: see [hook-useDeferredValue.md](hook-useDeferredValue.md).

## isPending

A state set around the work:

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

  function SaveButton() {
    return button({ disabled: pending, onclick: save }, () =>
      pending.val ? "Saving…" : "Save",
    );
  }

  return { SaveButton };
}
```

## In an action

Nothing to wrap. `startTransition(() => setMessages(...))` is `messages.val.push(...)`, as in
[hook-useOptimistic.md](hook-useOptimistic.md).

## A limit

React can spread a long render over several frames, Bau.js cannot. An update creating thousands of
elements, like 10,000 rows, holds the page for that frame either way: show fewer rows, with
pagination or a virtual list, or render them in parts over several frames. For lists that change,
`bau.loop` with a key updates only the rows concerned.
