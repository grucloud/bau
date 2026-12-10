# BauRouter

The router of [Bau](https://github.com/grucloud/bau) apps, in [368 lines of code](./bau-router.js):

- Nested routes, their paths given as regexes; the page not found is the last one, `{ path: ".*" }`
- Nested layouts: a layout is kept, with its state, while its route stays in the path
- Asynchronous loading
- `router.navigate(to, { replace, state, resetScroll })`
- `router.location`, a bau state: the path, the query, the hash and the state of the history
- Search params: a route validates the query and gives its defaults, `navigate(to, { search })`
- Redirects: a default page, a moved page, a guard of a route and its children, async
- Blocking: unsaved changes, asked before leaving by a link, back, forward or a reload
- `router.refresh()`, and a route `preload` called when a link to it is hovered
- Events: `router.on("leave" | "show", ({ from, to }) => {})`, for the modules following the pages
- Errors: `router.on("error", ({ error, to }) => {})`, a guard or a page that failed; the page stays
- An app served under a base path: `base: "/my-app"`

```js
// A layout shows the level below in its outlet
const LayoutApp = ({ outlet }) => div(nav(a({ href: "/" }, "Home")), () => outlet.val);

const router = BauRouter({
  context, // bau and window
  base: "/my-app",
  container: document.getElementById("app"),
  // Called once the router is in the context: the factories of the routes
  // can take context.router
  routes: () => [
    {
      // No action: a layout around its children; "" adds nothing to the path
      path: "",
      layout: LayoutApp,
      children: [
        { path: "", action: () => ({ title: () => "Home", component: PageHome }) },
        {
          path: "users/(?<id>\\d+)",
          action: ({ match }) => ({ title: () => "User", component: () => PageUser(match.groups) }),
        },
        // Not found: any other path
        { path: ".*", action: () => ({ title: () => "Not found", component: PageNotFound }) },
      ],
    },
  ],
});

// The title and the meta tags are functions: set again when the states they read change, a name
// loaded after the page shows
{
  path: "users/(?<id>\\d+)",
  action: ({ match }) => {
    getUser.run({ id: match.groups.id });
    return {
      title: () => getUser.data.val?.name ?? "User",
      // The <meta name> tags, following the states too
      meta: () => ({ description: `The profile of ${getUser.data.val?.name ?? "a user"}` }),
      component: PageUser,
    };
  },
};

// A guard: for this route and its children, a path to go to, or nothing to stay
{ path: "admin", layout: LayoutAdmin, redirect: async () => !(await isAdmin()) && "/login", children };
// The first page of a route
{ path: "", redirect: "/settings/general" };

// Unsaved changes: asked before leaving the page
const unblock = router.block({ when: () => dirty.val, confirm: () => confirmDialog("Leave?") });

router.navigate("/users/1");
// The query: validated by a route, search: (raw) => ({ page: Number(raw.page ?? 1) })
router.navigate("", { search: (query) => ({ ...query, page: query.page + 1 }) });
router.location.val.search.page;

// Before the page shown is replaced, once the new one is shown: the location of each
const stop = router.on("leave", ({ from, to }) => saveDraft(from.pathname));
router.on("show", ({ from, to, route }) => from?.pathname != "/inbox" && to.pathname == "/inbox" && focusInbox());
// A guard rejected, a page threw: the page stays, the url is the one that failed
router.on("error", ({ error, to }) => (failure.val = error));
// In a view: reactive
a({ href: "/", "aria-current": () => (router.location.val.pathname == "/" ? "page" : "false") }, "Home");
```

## Bundle size

Let's compare the bundle sizes thanks to [bundlephobia](https://bundlephobia.com/):

![bau-router gzip size](https://img.shields.io/bundlephobia/minzip/@grucloud/bau-router.svg?label=@grucloud/bau-router%20gzip%20size)

![universal-router gzip size](https://img.shields.io/bundlephobia/minzip/universal-router.svg?label=@universal-router%20gzip%20size)

![vue-router gzip size](https://img.shields.io/bundlephobia/minzip/vue-router.svg?label=@vue-router%20gzip%20size)

![react-router-dom gzip size](https://img.shields.io/bundlephobia/minzip/react-router-dom.svg?label=@react-router-dom%20gzip%20size)

## Workflow

Install the dependencies:

```sh
npm install @grucloud/bau-router
```

Import `@grucloud/bau-router`

```js
import BauRouter from "@grucloud/bau-router";
```

The following [example](./main.js) demonstrates how to use this router with the [Bau reactive library](https://github.com/grucloud/bau).

## Contribution

Bugs and suggestion can be discussed on its [GitHub project page](https://github.com/grucloud/bau/tree/main/bau-router).
