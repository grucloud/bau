# Routing

The ways a React app routes, and their Bau.js way. Part of the
[React to Bau.js skill](../SKILL.md).

## The ways a React app routes

- **React Router**, the most used: `<Routes>` and `<Route>`, or a data router
  (`createBrowserRouter`), with `useParams`, `<Link>` and `useNavigate`. In Bau.js:
  [bau-router](#react-router), a tree of routes whose paths are regexes.
- **No router library**: the path read from `window.location`, `pushState` to navigate,
  `popstate` for back and forward. Small apps and widgets. In Bau.js:
  [a state of the path](#without-a-router-library).
- **Hash routing**: `#/path`, React Router's `HashRouter`, for a static host that cannot serve the
  app for every path. In Bau.js: a state of the hash, in the bau skill's
  [routing.md](../../bau/reference/routing.md#without-bau-router-the-hash).
- **TanStack Router**: typed routes and search params. To come.
- **wouter**: a small router of hooks, `useRoute` and `useLocation`. To come.
- **Files as routes**: Next.js, React Router in framework mode (formerly Remix), a file per route,
  rendered on the server. To come. bau-router takes a tree of routes, not files; for server
  rendering, see [bau-astro](../../../../bau-astro).

Both examples below need a host that serves the app for every path, `/users/1` included: Vite's
dev server does; for a static host, copy `index.html` to `404.html` at build.

## React Router

A home page, a page per user with its id in the path, a page for the other paths. The Bau.js
version runs in [bau-router/examples/routes](../../../../bau-router/examples/routes), with e2e
tests.

```jsx
// React
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router";

function Home() {
  return <h1>Home</h1>;
}

function User() {
  const { userId } = useParams();
  return <h1>User {userId}</h1>;
}

function NotFound() {
  return <h1>Not found</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> <Link to="/users/1">User 1</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:userId" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
```

```js
// Bau.js, ui/app.js
import BauRouter from "@grucloud/bau-router";

export default function app(context) {
  const { bau } = context;
  const { div, nav, a, h1 } = bau.tags;

  function Home() {
    return h1("Home");
  }

  function User({ userId }) {
    return h1(`User ${userId}`);
  }

  function NotFound() {
    return h1("Not found");
  }

  // Around the pages: the page in its outlet
  function Layout({ outlet }) {
    return div(
      nav(a({ href: "/" }, "Home"), " ", a({ href: "/users/1" }, "User 1")),
      () => outlet.val,
    );
  }

  // Paths are regexes; their named groups are the props of the page. A route
  // without action holds a layout around its children.
  const routes = [
    {
      path: "",
      layout: Layout,
      children: [
        { path: "", action: () => ({ component: Home }) },
        {
          path: "users/(?<userId>[^/]+)",
          action: ({ match }) => ({ component: () => User(match.groups) }),
        },
        // Not found: any other path
        { path: ".*", action: () => ({ component: NotFound }) },
      ],
    },
  ];

  function App() {
    // The router shows the page of the current path in it
    const container = div();
    BauRouter({ context, container, routes: () => routes });
    return container;
  }

  return { App };
}
```

- `<Route path="/users/:userId">` is `path: "users/(?<userId>[^/]+)"`: a regex, without the
  leading `/`. Its named groups are the props of the page: `useParams()` is `{ userId }`.
- `<Link to="/users/1">` is a plain `a({ href: "/users/1" })`. `BauRouter` handles the clicks on
  the links of the app, and leaves to the browser the others: another origin, a new tab, a
  download.
- `<Route path="*">` is the last route, `{ path: ".*" }`.
- A layout route with `<Outlet />` is a route with a `layout`, which shows `() => outlet.val`. It
  is kept, with its state, while its route stays in the path.
- `useNavigate()` is `router.navigate(path)`, `navigate(path, { replace: true })` too. The router
  sets itself in the context: `const { router } = context`, in a factory created in `routes()`.
- `useLocation()` is `router.location.val`, a state: `{ pathname, search, hash, state }`.
- `useSearchParams()` is `router.location.val.search`, validated by the `search` of the route;
  `setSearchParams` is `router.navigate("", { search })`.
- `<Navigate to>` and `loader` redirects are a `redirect` on the route; `useBlocker` is
  `router.block({ when })`; `revalidate()` is `router.refresh()`.
- In an app, the routes are in `routes.js`, the pages loaded with `Lazy`: see the
  [bau-app skill](../../bau-app/SKILL.md). The whole API, with examples: the bau skill's
  [routing.md](../../bau/reference/routing.md). The active link:
  `"aria-current": () => (router.location.val.pathname == path ? "page" : "false")`.

## Without a router library

A home page, an about page, a page for the other paths, with no router. The Bau.js version runs in
[bau-router/examples/no-router](../../../../bau-router/examples/no-router), with e2e tests.

```jsx
// React
import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function navigate(path) {
  window.history.pushState({}, "", path);
  // pushState does not fire popstate: tell the subscribers
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Link({ to, children }) {
  // A click with a modifier key opens a new tab: left to the browser
  const onClick = (event) => {
    const { metaKey, ctrlKey, shiftKey, altKey } = event;
    if (metaKey || ctrlKey || shiftKey || altKey) return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={onClick}>
      {children}
    </a>
  );
}

const pages = {
  "/": () => <h1>Home</h1>,
  "/about": () => <h1>About</h1>,
};

export default function App() {
  const pathname = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
  );
  const Page = pages[pathname] ?? (() => <h1>Not found</h1>);
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> <Link to="/about">About</Link>
      </nav>
      <Page />
    </div>
  );
}
```

```js
// Bau.js, ui/app.js
export default function app(context) {
  const { bau, window } = context;
  const { div, nav, a, h1 } = bau.tags;
  const pathname = bau.state(window.location.pathname);
  // Back and forward
  window.addEventListener(
    "popstate",
    () => (pathname.val = window.location.pathname),
  );
  // A click with a modifier key opens a new tab: left to the browser
  const navigate = (event) => {
    const { metaKey, ctrlKey, shiftKey, altKey } = event;
    if (metaKey || ctrlKey || shiftKey || altKey) return;
    event.preventDefault();
    const href = event.currentTarget.getAttribute("href");
    window.history.pushState({}, "", href);
    pathname.val = href;
  };

  function Link(props, ...children) {
    return a({ ...props, onclick: navigate }, ...children);
  }

  const pages = {
    "/": () => h1("Home"),
    "/about": () => h1("About"),
  };

  function App() {
    return div(
      nav(Link({ href: "/" }, "Home"), " ", Link({ href: "/about" }, "About")),
      () => (pages[pathname.val] ?? (() => h1("Not found")))(),
    );
  }

  return { App };
}
```

- `useSyncExternalStore` on `popstate` is a `pathname` state, set on `popstate` and by `navigate`.
  React dispatches a `popstate` after `pushState` to tell its subscribers; Bau.js sets the state.
- `<Link to>` is a `Link({ href })` component: an `a` whose click calls `pushState` and sets the
  state, instead of loading the page. A click with a modifier key opens a new tab, as with React
  Router: it is left to the browser.
- The page is a function of the path, `pages[pathname.val]`, read in a reactive function.
- Once routes take parameters, or are nested, use bau-router.

## Coming back to a page

When the path changes, the page left is thrown away; coming back creates it again. With React
Router, without a router, and with bau-router alike: what the user typed in it is lost, and so is
the focus. Two ways to keep it.

**Keep the values**: in React, the state goes above the routes, in the app or in a store. In Bau.js,
it goes in the factory of the page, which runs once: the page is created again, its fields read the
same states.

```jsx
// React
import { useState } from "react";

function Search({ query, setQuery }) {
  return (
    <input value={query} onChange={(event) => setQuery(event.target.value)} />
  );
}

export default function App({ pathname }) {
  // Above the routes: kept when the search page is left
  const [query, setQuery] = useState("");
  return pathname == "/search" ? (
    <Search query={query} setQuery={setQuery} />
  ) : (
    <h1>Home</h1>
  );
}
```

```js
// Bau.js, ui/search.js
export default function search(context) {
  const { bau } = context;
  const { input } = bau.tags;
  // In the factory: kept when the page is left
  const query = bau.state("");
  const oninput = (event) => (query.val = event.target.value);

  function Search() {
    return input({ value: query, oninput });
  }

  return { Search };
}
```

In the [no-router example](#without-a-router-library), it is one more page:
`const { Search } = search(context)` in the factory of the app, then `"/search": Search` in `pages`.

**Keep the whole page**, with everything the browser holds: the fields, a `<details>` left open, the
scroll inside the page. React 19.2's `<Activity mode="hidden">` hides a page and keeps its state.
In Bau.js, the page stays in the document, with `hidden` while another one is shown:

```jsx
// React
import { Activity } from "react";

function Search() {
  return <input name="query" />;
}

export default function App({ pathname }) {
  return (
    <div>
      <Activity mode={pathname == "/search" ? "visible" : "hidden"}>
        <Search />
      </Activity>
      {pathname == "/" && <h1>Home</h1>}
    </div>
  );
}
```

```js
// Bau.js, ui/app.js
export default function app(context) {
  const { bau } = context;
  const { div, h1, input } = bau.tags;

  function App({ pathname }) {
    return div(
      // Created once, hidden while another page is shown
      div(
        { hidden: () => pathname.val != "/search" },
        input({ name: "query" }),
      ),
      () => (pathname.val == "/" ? h1("Home") : div()),
    );
  }

  return { App };
}
```

`pathname` is the state of the path. Do not keep the element of a page in a variable to put it back
later: bau drops the bindings of an element out of the document, and the page would no longer
update. Every page kept this way stays in memory: keep it for the pages worth it, like a long form.

**The focus** is lost either way: an element taken out of the document, or hidden, loses it. Give it
back with `autofocus` on the field, or `bauMounted: ({ element }) => element.focus()` on an element
created when the page is shown.
