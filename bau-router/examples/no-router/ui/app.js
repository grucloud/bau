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
