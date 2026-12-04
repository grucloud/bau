# Hash based routing

A minimal router, built on the **hashchange** event.

> For nested routes, clean urls and pages loaded on demand, use
> [bau-router](../../../../bau-router). The [feed-reader](../../../../examples/feed-reader) example
> shows how, and the [bau-app skill](../../bau-app/SKILL.md) describes the structure.

A link sets the hash of the url, such as `#/contact`. The **hashchange** listener writes the new
path into _pathnameState_, and a reactive function shows the view of that path:

```js
const { article, h1, nav, a, div } = bau.tags;

const HomeView = () => div("Home View");
const ContactView = () => div("Contact View");
const NotFound = () => div("Not Found ", 404);

const routes = {
  "/": HomeView,
  "/contact": ContactView,
};

const pathOfHash = () => window.location.hash.slice(1) || "/";

const Router = () => {
  const pathnameState = bau.state(pathOfHash());
  const onHashChange = () => (pathnameState.val = pathOfHash());

  return article(
    {
      bauMounted: () => {
        window.addEventListener("hashchange", onHashChange);
      },
      bauUnmounted: () => {
        window.removeEventListener("hashchange", onHashChange);
      },
    },
    h1("Router with hashchange"),
    nav(
      a({ href: "#/" }, "Home"),
      " | ",
      a({ href: "#/contact" }, "Contact"),
      " | ",
      a({ href: "#/page-not-exist" }, "Other"),
    ),
    () => {
      const View = routes[pathnameState.val] ?? NotFound;
      return View();
    },
  );
};
```

The initial view is the one of the current url, so a link to `#/contact` opens the contact view
directly.
