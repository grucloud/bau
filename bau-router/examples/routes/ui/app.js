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
    BauRouter({
      context,
      container,
      routes: () => routes,
    });
    return container;
  }

  return { App };
}
