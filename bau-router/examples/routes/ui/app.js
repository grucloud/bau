import BauRouter from "@grucloud/bau-router";

export default function app(context) {
  const { bau, window } = context;
  const { div, nav, a, h1 } = bau.tags;
  // The page of the current path
  const page = bau.state(div());

  function Home() {
    return h1("Home");
  }

  function User({ userId }) {
    return h1(`User ${userId}`);
  }

  function NotFound() {
    return h1("Not found");
  }

  // Paths are regexes; their named groups are the props of the page
  const routes = [
    { path: "", action: () => ({ component: Home }) },
    {
      path: "users/(?<userId>[^/]+)",
      action: ({ match }) => ({ component: User, props: match.groups }),
    },
  ];

  // Called at start, then on each navigation: a link clicked, back, forward
  BauRouter({
    routes,
    notFoundRoute: { component: NotFound },
    onLocationChange: ({ router }) => {
      const { pathname } = window.location;
      const { component, props = {} } = router.resolve({ pathname });
      page.val = component(props);
    },
  });

  return function App() {
    return div(
      nav(a({ href: "/" }, "Home"), " ", a({ href: "/users/1" }, "User 1")),
      () => page.val,
    );
  };
}
