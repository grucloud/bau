# useFetch

Part of the [React to Bau.js skill](../SKILL.md); the other hooks: [hooks.md](hooks.md), custom
hooks: [custom-hooks.md](custom-hooks.md).

## The problem

A component shows data from the server: it needs the data, whether it is loading, and the error if
it failed, and must drop the answer of a request made for an older id. `useFetch`, a custom hook,
wraps it.

Used to:

- load the item of a page from its id;
- load a list when a filter changes;
- show a spinner while loading and an alert when the request fails.

## React and Bau.js

React fetches in a `useEffect` that depends on the URL, and ignores an answer that comes after the
cleanup. In Bau.js, a function makes the `data`, `error` and `loading` states and a `load` function
that writes them; a counter drops the answers of older requests. Call `load` when the component is
created, or from a `bau.derive` in the factory when the URL depends on a state.

```jsx
// React, hooks/useFetch.js
import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    fetch(url)
      .then((response) => response.json())
      .then((json) => !ignore && setData(json))
      .catch((err) => !ignore && setError(err))
      .finally(() => !ignore && setLoading(false));
    return () => (ignore = true);
  }, [url]);
  return { data, error, loading };
}
```

```jsx
// React, User.jsx
import { useFetch } from "./hooks/useFetch";

export default function User({ id }) {
  const { data, error, loading } = useFetch(`/api/users/${id}`);
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error.message}</p>;
  return <h1>{data.name}</h1>;
}
```

```js
// Bau.js, utils/fetchState.js
// The data, error and loading states of a request, and load to run it. The
// answer of an older request is dropped: only the last one counts
export const fetchState = ({ bau, window }) => {
  const data = bau.state();
  const error = bau.state();
  const loading = bau.state(false);
  let last = 0;

  // Writes the states, reads none: called while rendering or from a derive,
  // it subscribes nothing
  const load = async (url) => {
    const request = ++last;
    loading.val = true;
    error.val = undefined;
    try {
      const response = await window.fetch(url);
      if (!response.ok)
        throw Error(`${response.status} ${response.statusText}`);
      const json = await response.json();
      if (request == last) data.val = json;
    } catch (err) {
      if (request == last) error.val = err;
    } finally {
      if (request == last) loading.val = false;
    }
  };

  return { data, error, loading, load };
};
```

```js
// Bau.js, ui/user.js
import { fetchState } from "../utils/fetchState.js";

export default function user(context) {
  const { bau } = context;
  const { div, p, h1 } = bau.tags;

  return function User({ id }) {
    // Per instance: each user has its own request
    const { data, error, loading, load } = fetchState(context);
    load(`/api/users/${id}`);

    return div(() =>
      loading.val
        ? p("Loading…")
        : error.val
          ? p({ role: "alert" }, error.val.message)
          : h1(data.val?.name),
    );
  };
}
```

## The URL from a state

When the id is a state, a page showing the selected user, create the states in the factory and
load from a derive: it runs again each time the id changes. `load` reads no state, so the derive
depends on the id only.

```js
// Bau.js, ui/selectedUser.js
import { fetchState } from "../utils/fetchState.js";

export default function selectedUser(context) {
  const { bau, stores } = context;
  const { div, p, h1 } = bau.tags;
  const { data, error, loading, load } = fetchState(context);

  bau.derive(() => load(`/api/users/${stores.selection.userId.val}`));

  return function SelectedUser() {
    return div(() =>
      loading.val
        ? p("Loading…")
        : error.val
          ? p({ role: "alert" }, error.val.message)
          : h1(data.val?.name),
    );
  };
}
```

- `response.ok` is checked: `fetch` does not reject on a 404 or a 500.
- Data shared by several pages, with a cache and an invalidation, is a store: see React Query in
  [libraries.md](libraries.md).
- Sending a form: [hook-useActionState.md](hook-useActionState.md).
