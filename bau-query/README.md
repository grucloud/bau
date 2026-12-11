# Bau Query

`@grucloud/bau-query` provides reactive queries for reads and mutations for
writes. Pass the app's existing Bau context to `BauQuery`.

## Example

Run the [todo list example](./example) from the repository root and click
**Load todos** to fetch its local JSON file.

```sh
pnpm --dir bau-query/example dev
```

```js
// src/stores/todoStore.js
import BauQuery from "@grucloud/bau-query";

export default function todoStore(context) {
  const { query } = BauQuery(context);
  const todos = query({
    queryKey: ["todos"],
    queryFn: async ({ signal }) => {
      const response = await context.window.fetch("/api/todos", { signal });
      if (!response.ok)
        throw new Error(`Could not load todos (${response.status})`);
      return response.json();
    },
    initialData: [],
  });
  return { todos };
}
```

The view reads the query from `context.stores.todo`. Reading `.val` inside the
reactive child updates the view as the request progresses.

```js
// src/ui/todoList.js
export default function todoList({ bau, stores }) {
  const { button, div, p, ul, li } = bau.tags;
  const { run, isPending, error, data, completed } = stores.todo.todos;

  function TodoList() {
    return div(
      button(
        {
          type: "button",
          disabled: isPending,
          // A failure is in the query's error state, rendered below
          onclick: () => run(),
        },
        "Refresh todos"
      ),
      () => {
        if (isPending.val) return p({ role: "status" }, "Loading todos…");
        if (error.val) return p({ role: "alert" }, error.val);
        if (!completed.val) return "";
        if (!data.val.length) return p("No todos yet.");
        return ul(data.val.map(({ title }) => li(title)));
      }
    );
  }

  return { TodoList };
}
```

## Where to call `run()`

- **On a button click**, call `run()` inside the event handler, as in the
  Refresh button above. Creating the view only registers the handler.
- **On navigation**, call `run()` inside the matching route's `action`. Return
  the page immediately so it can display the loading state.
- **On app startup**, register the store first and start the initial request
  from the entry point. This works for data needed as soon as the app opens.

### Load from a route

```js
// src/routes.js
import todoList from "./ui/todoList.js";

export default function createRoutes(context) {
  const { TodoList } = todoList(context);
  const { run } = context.stores.todo.todos;

  return [
    {
      path: "todos",
      action: () => {
        run(); // TodoList displays the error from the query state
        return { title: "Todos", component: TodoList };
      },
    },
  ];
}
```

In the app entry point, register `context.stores.todo` and start BauRouter with
`routes: () => createRoutes(context)`. With an empty router base, visiting
`/todos` starts the request. Defining the route leaves the query idle until
the router calls its action.

### Load during bootstrap

```js
// src/main.js
import { createContext } from "@grucloud/bau-ui/context";
import todoStore from "./stores/todoStore.js";
import todoList from "./ui/todoList.js";

const context = createContext({ config: {} });
context.stores = { todo: todoStore(context) };

const { TodoList } = todoList(context);
context.stores.todo.todos.run(); // TodoList displays the error from the query state
document.getElementById("app").replaceChildren(TodoList());
```

## Query behavior

- Declare a query with `query({ queryKey, queryFn, initialData })` and start
  it with `run()`. The query function receives `{ queryKey, signal }`. Include
  variables you know when creating the query in the key, such as `["todo", id]`.
  For values available when a route or event calls `run(...args)`, declare
  those arguments after the context in `queryFn`.
  Forward `signal` to the request to cancel its work.
- Each call to `query` creates its own states. To share a query across
  views, create it once in a store and pass that store through the context.
- `run()` never rejects. It resolves to `{ data }` on success, `{ error }`
  with the thrown error on failure, or `{ aborted: true }` when a newer run
  superseded it. A call site that does not await needs no `catch`; one that
  does reads the outcome:

  ```js
  const { data: user, error } = await authenticatedUser.run({ password });
  if (error) return;
  ```

- A new run supersedes the previous pending run of that query. A superseded
  run cannot update the latest run's states.
- A successful run sets `data.val` to the action's result. A nullish result
  restores `initialData`, which defaults to `undefined`.
- A failure stores its message in `error.val` for the view.

## Mutations

Use `mutation({ mutationKey, mutationFn })` for a write. Declare it in the
store and call `run(variables)` from an event handler. Like a query's,
`run()` never rejects: it resolves to `{ data }` with the write result, or
`{ error }` with the thrown error. Writes are never superseded.

```js
import BauQuery from "@grucloud/bau-query";

export default function todoStore(context) {
  const { mutation } = BauQuery(context);
  const addTodo = mutation({
    mutationKey: ["todos", "create"],
    mutationFn: async ({ title }) => {
      const response = await context.window.fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!response.ok)
        throw new Error(`Could not add todo (${response.status})`);
      return response.json();
    },
  });
  return { addTodo };
}

// In an event handler: the view reads the mutation's error state
const { error } = await stores.todo.addTodo.run({ title: "Write the agenda" });
if (error) return;
```

- `mutationFn(variables, context)` receives the optional `mutationKey` and
  `meta` in its context. The key labels the operation.
- Read `data.val`, `error.val`, `variables.val`, and `status.val` in the view.
  The flags are `isIdle`, `isPending`, `isSuccess`, and `isError`. For example,
  pass `disabled: addTodo.isPending` to a submit button.
- Factory callbacks `onMutate`, `onSuccess`, `onError`, and `onSettled` are
  awaited for each call. `onMutate` runs before `mutationFn`. The lifecycle
  callbacks receive the mutation context as their last argument.
- Writes run independently. `reset()` clears the visible state without
  interrupting a pending write. Automatic retry is off by default and can be
  enabled with `retry` and `retryDelay`.

Bau uses mutation options similar to
[TanStack mutations](https://tanstack.com/query/latest/docs/framework/react/reference/functions/useMutation).
Bau mutation state belongs to the returned instance. Refresh affected reads
explicitly by calling their `run()` after a successful write.

See the [data-fetching guide](../doc/data-fetching.md) for more examples.
[GCCD](../examples/gccd/src/stores/projectStore.ts) shows queries in an app
with a shared REST client.
