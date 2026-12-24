# Stores

A store holds states shared by several components, one file per store in `src/stores`, created in `main.ts` and keyed without the `Store` suffix:

```ts
// src/stores/listStore.ts
import type { Context } from "@grucloud/bau-ui/context";

// The last list shown, for the previous / next and back links of the reader
export default function listStore(context: Context) {
  const { bau, config } = context;
  return {
    last: bau.state({ href: `${config.base}/all`, title: "All items", ids: [] as string[] }),
  };
}
export type ListStore = ReturnType<typeof listStore>;
```

The current path is not a store: it is `context.router.location`.

Before adding a store of states, grep who uses it: if only one component reads and writes it, make it local instead. A domain store (the app data with its persistence and the functions that change it) is fine in `stores/` too.

## A store per REST resource

Every request lives in the store of its REST resource: `/api/places` in `placeStore`, `/api/properties` in `propertyStore`, `/api/availability` in `availabilityStore`, not several resources in a `catalogStore`. The store is in `stores/` even when one page uses it.

- **One query or mutation per operation, named after it**: `getAllPlaces`, `getPlace`, `getAvailability`, `createPlace`. The store returns them as they are, `{ getAllPlaces }`: no `loadPlaces` wrapper, no cache or "load once" helper around `run()`.
- **The query function does the whole request**: the url, the `signal`, the status check, the parsing, and the error messages. A failure throws the message the page shows: the query keeps it in `error`.
- **Values known when it runs are its arguments**: `getAvailability.run({ place, from, to, persons })`, received after the query context, `queryFn: ({ signal }, { place, from, to })`. A new run aborts the pending one.
- **Callers take the query from the context and run it**: `const { getAllPlaces } = context.stores.place`. `run()` never rejects: a failure is in the query's `error` state for the page to show, so the call site is just `getAllPlaces.run()`, without `catch`. Code that awaits reads the outcome, `{ data }`, `{ error }` or `{ aborted: true }`: `const { data: user, error } = await getUser.run({ id }); if (error) return;`.
- **The page reads its states in a reactive function**: `isPending`, `error`, `data`, `completed`, each through `.val`; "Try again" calls `run()` again.
- **Each entry creates the stores its pages use**: `context.stores = { place: placeStore(context) }`, before `BauRouter`. A page showing two resources reads both stores.

```js
// src/stores/placeStore.js
import BauQuery from "@grucloud/bau-query";

export default function placeStore(context) {
  const { window } = context;
  const { query } = BauQuery(context);
  const getAllPlaces = query({
    queryKey: ["places"],
    queryFn: async ({ signal }) => {
      const response = await window.fetch("/api/places", { signal });
      if (!response.ok) throw new Error(`Could not load places (${response.status})`);
      return response.json();
    },
    initialData: [],
  });
  return { getAllPlaces };
}
```

```js
// src/ui/landingPlaces.js
export default function landingPlaces({ bau, stores }) {
  const { button, li, p, ul } = bau.tags;
  const { data, error, completed, run } = stores.place.getAllPlaces;
  const retry = () => run();

  function LandingPlaces() {
    return () => {
      if (error.val) return p({ role: "status" }, "We couldn’t load the places. ", button({ type: "button", onclick: retry }, "Try again"));
      if (!completed.val) return p({ role: "status" }, "Loading places…");
      return ul(data.val.map(({ name }) => li(name)));
    };
  }

  return { LandingPlaces };
}
```

The page of an item loads it in its action, without waiting: the page shows at once, with its loading state. Its title, the item's name, is a function: the router sets it again once the data is there.

```js
{
  path: "places/(?<slug>[^/]+)/?",
  action: ({ match }) => {
    getPlace.run({ slug: match.groups.slug });
    return {
      title: () => getPlace.data.val?.name ?? (getPlace.error.val ? "Place" : "Loading…"),
      component: PagePlace,
    };
  },
},
```

The page checks `completed` first: it is `false` from the start of `run()`, so the page shows "Loading…", not the item shown before. Then the error, with a "Try again" button calling `router.refresh()`, which runs the action again; then no data, "Place not found", when the query resolves a 404 to no data.
