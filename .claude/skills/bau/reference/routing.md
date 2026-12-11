# Routing

[bau-router](../../../../bau-router) maps the path of the url to a page, shown in its layouts. Its
location is a bau state, read by the views like any other. For the structure of a whole app, its
`main.ts` and `routes.ts`, see the [bau-app skill](../../bau-app/SKILL.md).

## The router

```js
import BauRouter from "@grucloud/bau-router";

BauRouter({
  context, // { bau, window }: the router sets itself in it, context.router
  base: "/my-app", // the path the app is served at; "" by default
  container: document.getElementById("app"), // where the page is shown
  // Called once, with context.router set: the factories can take it
  routes: () => {
    // A listener added here hears the first page: the focus, analytics
    context.router.on("show", ({ to }) => analytics.page(to.pathname));
    return createRoutes({ context, LayoutApp: layoutApp(context) });
  },
});
```

- `routes` is a function: the router puts itself in the context first, so the factories created
  while building the routes, the layouts and the pages, can take `router` from the context.
  `router.location` is already set then.
- The router sets `document.title` to the `title` of the page, a function: again each time a
  state it reads changes, until another page shows. A title carries its suffix itself:
  `() => "Home · My App"`. `meta` sets the `<meta name>` tags the same way:
  [Title and meta](#title-and-meta). A [`show` listener](#events) gets the result of the route,
  with any other key the action returned.
- It shows the first page at once, then a page for each new path: a link clicked, `navigate`,
  back and forward.

## The routes

```js
export const createRoutes = ({ context, LayoutApp }) => {
  const { Lazy } = lazy(context);
  return [
    // The landing page, without layout: in the container
    { path: "", action: () => ({ title: () => "Home", component: PageLanding }) },
    {
      // No action: a layout around its children; "" adds nothing to the path
      path: "",
      layout: LayoutApp,
      children: [
        {
          path: "users/(?<id>\\d+)",
          action: ({ match }) => ({
            title: () => "User",
            component: () =>
              Lazy({
                getModule: () => import("./ui/pageUser"),
                name: "PageUser",
                props: match.groups,
              }),
          }),
        },
        // The page not found: any other path, last
        {
          path: ".*",
          action: () => ({ title: () => "Not found", component: PageNotFound }),
        },
      ],
    },
  ];
};
```

- **A path is a regex**, without the leading `/`, joined to the paths of its parents with `/`.
  Named groups are in `match.groups`; decode them with `decodeURIComponent` when they can hold
  encoded characters. A `RegExp` works too: `path: /users\/(?<id>\d+)/`.
- **The first route that matches wins**, in the order of the tree. The page not found is the last
  route, `{ path: ".*" }`, in the layout it should have. A path that matches no route is an
  [error](#errors).
- **A route with an `action` is a page**: `action({ match, search })` returns
  `{ title, component }`. The router calls `component()`, without argument: pass the props in a
  closure, `() => PageUser(match.groups)`.
- **A route without action** holds what its children share: a `layout`, a `redirect`, a `search`,
  a `preload`.

## Layouts and their outlet

A layout takes `{ outlet }`, a state holding the level below, a page or a nested layout:

```js
export default function layoutApp(context) {
  const { bau } = context;
  const { div, header, main } = bau.tags;
  // Created once: the layout is kept while its route stays in the path
  function LayoutApp({ outlet }) {
    return div(
      header("My app"),
      main(() => outlet.val),
    );
  }

  return { LayoutApp };
}
```

- A layout is created when its route comes in the path of the page, and kept, with its states and
  what the user typed in it, while it stays: only `outlet.val` changes.
- Layouts nest: a `layout` on a child route is shown in the outlet of its parent's.
- A page that should be shown without the layout of the others, like a landing page or a login
  page, is a route outside the layout route, or in another one.

## The location

`router.location` is a state: `{ pathname, search, hash, state }`, the pathname without the base.
Read it in a reactive function, like any state:

```js
const { router } = context;
// The active link
a(
  {
    href: `${config.base}/all`,
    "aria-current": () =>
      router.location.val.pathname == "/all" ? "page" : "false",
  },
  "All",
);
```

## Navigating

- **Links** are plain `a({ href })`, with the base: ``a({ href: `${config.base}/users/1` })``.
  The router handles a click on a link of the app, and leaves to the browser the others: another
  origin, a new tab, a download, a link to an anchor of the page.
- **In code**: `router.navigate(path, options)`, the path without the base:

```js
router.navigate("/users/1");
router.navigate("/search/bau", { replace: true }); // replaces the entry of the history
router.navigate("/search/bau", { state: { keepFocus: true } }); // in router.location.val.state
router.navigate("/users/2", { resetScroll: false }); // another path scrolls to the top by default
router.navigate("?tab=2"); // a query or a hash alone stays on the page
```

- `history.pushState` alone does not tell the router: use `navigate`. In a test, dispatch a
  `popstate` after it: `dispatchEvent(new PopStateEvent("popstate"))`.
- A component of bau-ui following the query, like the tabs or the stepper, sees a change made by
  `navigate("?step=2")`.

## Search params

A route validates the query and gives its defaults with `search`; it applies to its children, each
`search` merged over the query of its parents:

```js
{
  path: "items",
  search: (raw) => ({ page: Number(raw.page ?? 1), sort: raw.sort ?? "name" }),
  action: ({ search }) => ({ title: () => `Page ${search.page}`, component: () => PageItems(search) }),
}

router.location.val.search.page; // 1, a number
router.navigate("", { search: (query) => ({ ...query, page: query.page + 1 }) });
router.navigate("/items", { search: { sort: "date", page: undefined } }); // undefined or null: left out
```

A change of the query alone does not create the page again: a view reading
`router.location.val.search` updates.

## Redirects and guards

A `redirect` on a route applies to it and its children: a path, or a function of `{ match, search }`
giving a path, nothing to stay, or a promise of either. The path replaces the entry of the history.

```js
// The first page of a route: a route with a redirect and no children
{ path: "", redirect: "/settings/general" },
// Moved
{ path: "old/(?<id>\\d+)", redirect: ({ match }) => `/items/${match.groups.id}` },
// A guard, for the route and its children
{ path: "admin", layout: LayoutAdmin, redirect: async () => !(await isAdmin()) && "/login", children },
```

While a promise waits, the page stays; a newer navigation drops its answer. A redirect that throws
or rejects does not let the page through: it is an [error](#errors).

## Unsaved changes

```js
const unblock = router.block({
  when: () => dirty.val,
  confirm: () => confirmDialog("Leave this page?"), // a boolean or a promise; window.confirm by default
});
```

The user is asked before leaving the page by a link, `navigate`, back or forward, and before the
tab is closed or reloaded. A block lasts as long as the page shown when it was set: the next page
starts without it.

## Events

A module that follows the pages, a focus manager, a notifier, a draft saver, listens to them
with `router.on`, which returns the function removing the listener:

```js
// Before the page shown is replaced: it is still in the document
const stop = router.on("leave", ({ from, to }) => {
  if (document.activeElement?.matches("input, textarea"))
    document.activeElement.blur();
});
// Once the new page is in its layouts
router.on("show", ({ from, to, route }) => {
  if (to.pathname == "/inbox" && from?.pathname != "/inbox") focusInbox();
});
```

- `from` and `to` are locations, `{ pathname, search, hash, state }`: the page left and the new
  one. `from` is undefined for the first page.
- They fire once per page shown: a link, `navigate`, back, forward, `refresh()`, after the
  redirects. Another query or hash of the same page fires nothing: watch `router.location` for
  it.
- A listener added in `routes()` hears the first page; one added later, the next ones.
- The DOM is updated in a microtask: to measure the new page, wait a frame,
  `requestAnimationFrame`.

To know whether the user navigated while an operation was pending, no listener is needed:
`router.location.val` is a new object on each change.

```js
const at = router.location.val;
await archiveThread();
// Still there: go home; moved on: the user's choice wins
if (router.location.val === at) router.navigate("/");
```

## Title and meta

What React Helmet does, without a library: the action returns the head of its page with the
component, `title` and `meta`, both functions. The router writes them in `<head>` when the page
shows, then each time a state they read changes, until another page shows.

```js
action: ({ match }) => {
  getUser.run({ id: match.groups.id });
  const name = () => getUser.data.val?.name;
  return {
    title: () => `${name() ?? "User"} · My App`,
    // <meta name> tags: { name: content }
    meta: () => ({ description: `The profile of ${name() ?? "a user"}`, robots: "noindex" }),
    component: PageUser,
  };
},
```

- `meta` sets `<meta name>` tags, creating those missing. A name the next page does not give, or
  gives `undefined`, gets back its tag of the html, `index.html`, or none: a `noindex` does not
  stay on the pages after.
- A title carries its suffix itself, `· My App`: a `show` listener is not for the head.
- Search engines run the JavaScript and read them; the link previews of social networks and chat
  apps, Open Graph and Twitter cards, do not: those pages need to be rendered on the server or at
  build, with bau-astro. `meta` sets only `<meta name>` tags, not `<meta property="og:...">`.

## Errors

A redirect that throws or rejects, an action, a component or a layout that throws, a path that
matches no route: the page stays, with its blockers, and the url is the one that failed. The
listeners of `error` are told; with none, the error is thrown.

Like an error page in place of the route, the url kept, "Try again" being `router.refresh()`:

```js
// In the layout of the app: the page, or the error of the last navigation
const failure = bau.state(null);
router.on("error", ({ error, to }) => (failure.val = error));
router.on("show", () => (failure.val = null));

main(() =>
  failure.val
    ? ErrorView({ error: failure.val, retry: () => router.refresh() })
    : outlet.val,
);
```

- A rejection of a navigation left is dropped: the user has moved on.
- An error thrown later, by a reactive function of the page, is not the router's: bau runs it.

## Refresh and preload

- `router.refresh()`: the page again, its redirects checked, its layouts kept. After a log in, for
  instance.
- `preload: () => import("./ui/pageSettings")` on a route: called once, when a link to one of its
  pages is hovered or focused.

## Pitfalls

- **A factory created before `BauRouter`** has no `context.router`: a store, a REST client. Read
  `context.router` when the function runs, not in the factory. The factories created in `routes()`
  can destructure it: `const { router } = context`.
- **A component takes no argument**: `component()` is called without props.
- **`.*` matches everything**: put it last, after the layout routes it must not hide.

## Without bau-router: the hash

For a host that cannot serve the app for every path, a minimal router on the `hashchange` event.
A link sets the hash, `#/contact`; the listener writes the path into a state, and a reactive
function shows its view:

```js
const { article, nav, a, div } = bau.tags;

const routes = {
  "/": () => div("Home"),
  "/contact": () => div("Contact"),
};

const pathOfHash = () => window.location.hash.slice(1) || "/";

const Router = () => {
  const pathname = bau.state(pathOfHash());
  const onHashChange = () => (pathname.val = pathOfHash());

  return article(
    {
      bauMounted: () => window.addEventListener("hashchange", onHashChange),
      bauUnmounted: () =>
        window.removeEventListener("hashchange", onHashChange),
    },
    nav(a({ href: "#/" }, "Home"), " | ", a({ href: "#/contact" }, "Contact")),
    () => (routes[pathname.val] ?? (() => div("Not found")))(),
  );
};
```

The first view is the one of the current url: a link to `#/contact` opens the contact view.
