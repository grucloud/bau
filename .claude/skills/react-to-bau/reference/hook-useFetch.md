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
cleanup. In Bau.js, put the request and its states in a store or request helper. Start it from app
initialization or a route action and let the component read the states.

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

In Bau, use [`@grucloud/bau-query`](../../../../doc/data-fetching.md) to wrap the request,
forward the signal to `fetch`, and expose the result as reactive state. When the
route changes, run the query with the new ID. If a shared selection state drives
the request, set up the effect alongside the store and read the selection
synchronously before calling `run`. A newer run cancels the previous one.

Read `isPending.val`, `error.val`, and `data.val` in the view. When the view displays
the query's error state, catch the rejection at the call site.

To reload a query after a write, see [React Query and SWR](libraries.md#data-fetching-react-query-swr-rtk-query).
For sending a form, see [useActionState](hook-useActionState.md).
