# useDeferredValue

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md).

## The problem

A field drives a slow render: each keystroke waits for the list or the chart to render again, and
typing lags. `useDeferredValue` lets the field update at once and the slow part follow, with the old
value shown meanwhile.

Used to:

- search as you type in a long list;
- a live preview following an editor: markdown, a chart, a diagram;
- the suggestions of an autocomplete;
- keep the old results shown while the new ones load.

## React and Bau.js

`useDeferredValue` gives an old value of a state while React renders the new one in the background:
the input is updated at once, a heavy list follows when React has time. Bau.js has nothing to
interrupt: a change of state updates only the elements that read it. Usually there is nothing to
do, the update is small. When it is heavy, like filtering a long list on each keystroke, postpone
the heavy state: the input is painted at once, the list when the typing pauses.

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

  function Search() {
    return div(input({ value: query, oninput }), () =>
      ul(results.val.map((item) => li(item))),
    );
  }

  return { Search };
}
```

- The input reads `query`, set on each keystroke; the list reads `results`, set 150 ms after the
  last one.
- For lists that change, `bau.loop` with a key updates only the rows concerned. A very long list:
  see the limit in [hook-useTransition.md](hook-useTransition.md#a-limit).
