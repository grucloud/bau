# Data fetching in Bau apps

Keep asynchronous requests in a store or a request helper. Start the initial load
from app initialization or a route action. For later loads, let event handlers call
a store action. The component function reads reactive state and returns DOM. Calling
`run()` in the component body starts a request every time that component is created,
even if the call is never awaited.

## Bau Query

Call [`BauQuery`](../bau-query) with your app's context to get the `query`
factory. Each call to `query` wraps an async action in an independent query.

```ts
// src/stores/todoStore.ts
import type { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

type Todo = { id: number; title: string };

export default function todoStore(context: Context) {
  const { query } = BauQuery(context);
  const todos = query({
    queryKey: ["todos"],
    queryFn: async ({ signal }): Promise<Todo[]> => {
      const response = await context.window.fetch("/api/todos", { signal });
      if (!response.ok) throw new Error(`Could not load todos (${response.status})`);
      return response.json();
    },
    initialData: [],
  });
  return { todos };
}
```

```js
// src/ui/todoList.js
export default function todoList({ bau, stores }) {
  const { div, p, ul, li } = bau.tags;
  const { isPending, error, data } = stores.todo.todos;
  function TodoList() {
    return div(() =>
      isPending.val
        ? p("Loading…")
        : error.val
          ? p({ role: "alert" }, error.val)
          : ul(data.val.map(({ title }) => li(title)))
    );
  }

  return { TodoList };
}
```

Define store factories in `src/stores`. In the app entry point, create the
context once and attach the stores to `context.stores` before creating any
component factories or starting the router. Register `todoStore` under `todo`.
Every component factory receives the same context, so `todoList(context)` reads
its query from `context.stores.todo`.

```js
// src/main.js
import { createContext } from "@grucloud/bau-ui/context";
import todoStore from "./stores/todoStore";
import todoList from "./ui/todoList.js";

const context = createContext({ config: {} });
context.stores = { todo: todoStore(context) };

const { TodoList } = todoList(context);
context.stores.todo.todos.run(); // A failure is in the query's error state: TodoList displays it
document.getElementById("app").replaceChildren(TodoList());
```

- Read `data`, `isPending`, `error`, and `completed` through `.val`. On failure,
  `error.val` holds the message.
- `run()` never rejects: it resolves to `{ data }`, `{ error }` with the thrown error,
  or `{ aborted: true }`. A call site that does not await needs no `catch`; one that
  awaits reads the outcome, `const { data, error } = await query.run()`.
- The query function receives `{ queryKey, signal }`. Forward `signal` to `fetch`. Each run aborts
  the previous run of that query. An aborted run resolves to `{ aborted: true }` and leaves
  the latest run's state alone, even if the action ignored its signal.
- Keep separate queries for independent operations. For an example of reloading
  a query after a write, see the [React-to-Bau migration guide](../.claude/skills/react-to-bau/reference/libraries.md#data-fetching-react-query-swr-rtk-query).

## Examples that fetch data

| Example | Where the request lives |
| --- | --- |
| [GCCD](../examples/gccd/src/stores/projectStore.ts) | Domain stores wrap REST calls in cancellable Bau queries. The [REST client](../examples/gccd/src/rest.ts) forwards the signal. Some [page components](../examples/gccd/src/pages/project/projectUserPage.ts) still call `run()` during render. The [resources tree](../examples/gccd/src/components/resourcesTree.ts) has a local query whose fetch does not forward the signal. |
| [Rest Countries](../examples/rest-countries/src/countryStore.ts) | The country store owns requests and [routes](../examples/rest-countries/src/routes.ts) start the initial loads. Its older [`UseQuery`](../examples/rest-countries/src/useQuery.ts) skips overlapping requests. |
| [Feed Reader](../examples/feed-reader/src/feeds/refresh.ts) | A refresher owns feed requests and tracks cancellation per feed. The optional [server proxy](../examples/feed-reader/server/feedProxy.ts) fetches feeds on the server. |
| [Bau Kit](../examples/bau-kit/src/pages/admin/footer.js) | The admin footer factory uses an older [`useQuery`](../examples/bau-kit/src/utils/useQuery.js) that starts a backend version request when the helper is created. |
| [Fetch Data](../examples/fetch-data/main.js) | `App()` starts a GitHub request during render. |
| [Exchange Rate](../examples/exchange-rate/src/exchangeRate.ts) | The component starts the initial request during render. Later requests come from events, and a request counter guards against stale results. |
| [Highlight](../examples/highlight/src/highlighter.ts) | The component starts a text request during render. |
| [IP Address Tracker](../examples/ip-address-tracker/ipAddressTracker.js) | The form's submit handler awaits a helper in the same file. The example can also use a mock response. |
