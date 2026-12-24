# The app: main.ts, routes, layouts, links, TypeScript

The structure of the whole app, created in `main.ts`. The router itself, its search params, redirects and guards: [routing.md](routing.md).

## main.ts

```ts
const context = createContext({ config }) as AppContext;
context.stores = {
  data: dataStore(context),
  list: listStore(context),
};
context.refresher = createRefresher(context.stores.data);

// The router sets itself in the context, context.router, then calls routes():
// the layout and the pages created there can take it
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    return createRoutes({ context, LayoutApp: layoutApp(context) });
  },
});
```

Assign helpers explicitly rather than with `Object.assign`, so the reader sees what the context holds. The router sets `document.title` to the title of the route, a function, which carries any suffix itself. A `show` listener, `router.on("show", ...)`, is for what comes on top, the focus, analytics. Added in `routes()`, it hears the first page too.

A factory created before `BauRouter`, like a store, has no `context.router` yet: it reads `context.router` when its function runs. The factories created in `routes()`, the layout and the pages, destructure it: `const { router } = context`.

## Routes

Paths are regexes joined with their parents; named groups are the page props. The pages are children of a route with the layout of the app; the page not found is the last one, `.*`. Pages are loaded with `Lazy`, straight from `ui/`:

```ts
export const createRoutes = ({ context, LayoutApp }: { context: AppContext; LayoutApp: Layout }) => {
  const { Lazy } = lazy(context);
  return [
    {
      // The landing page, without the layout of the app
      path: "",
      action: () => ({
        title: () => "Home",
        component: () =>
          Lazy({ getModule: () => import("./ui/pageLanding"), name: "PageLanding" }),
      }),
    },
    {
      // The other pages, in the layout of the app
      path: "",
      layout: LayoutApp,
      children: [
        {
          path: "feed",
          children: [
            {
              path: "(?<feedId>[^/]+)",
              action: ({ match }: { match: RegExpMatchArray }) => ({
                title: () => "Feed",
                component: () =>
                  Lazy({
                    getModule: () => import("./ui/pageFeedView"),
                    name: "PageFeedView",
                    props: { feedId: decodeURIComponent(match.groups!.feedId) },
                  }),
              }),
            },
          ],
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: () => "Not found",
            component: () =>
              Lazy({ getModule: () => import("./ui/pageNotFound"), name: "PageNotFound" }),
          }),
        },
      ],
    },
  ];
};
```

`Lazy` calls `module.default(context)(props)`. Decode URI components in the groups when they can contain encoded characters.

## Layouts

The router creates a layout when its route comes in the path, and keeps it while it stays: only the page in its `outlet` changes.

```ts
export default function layoutApp(context: AppContext) {
  const { bau, css } = context;
  const { div, main } = bau.tags;
  const { Sidebar } = sidebar(context);

  // The page in its outlet, set by the router
  function LayoutApp({ outlet }: { outlet: State<HTMLElement> }) {
    return div({ class: className }, Sidebar(), main({ id: "main" }, () => outlet.val));
  }

  return { LayoutApp };
}
```

## Links and navigation

- Links are plain `` a({ href: `${config.base}/feed/${encodeURIComponent(id)}` }) ``; bau-router handles the clicks.
- In code: `router.navigate("/feed/3")`, without the base. Not `history.pushState`, which the router does not see.
- Active link: `"aria-current": () => (router.location.val.pathname == path ? "page" : "false")`.
- With a Vite `base`, set `config.base = import.meta.env.BASE_URL.replace(/\/$/, "")` and give it to `BauRouter`. For static hosts, copy `index.html` to `404.html` at build.
- Search params, redirects and guards, unsaved changes: [routing.md](routing.md).

## TypeScript

The bau-ui `Context` types `config`, `stores` and `router` as `any`: omit them, or `any` wins over the app's types. Define:

```ts
export type AppContext = Omit<Context, "config" | "stores" | "router"> & {
  config: Config;
  stores: Stores;
  // Set by the router: location, navigate
  router: Router; // import type { Router } from "@grucloud/bau-router"
};
```

and cast once: `createContext({ config }) as AppContext`.
