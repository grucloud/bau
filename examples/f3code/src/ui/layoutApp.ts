// The layout of the app: the sidebar with the links, and the page.

import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";

const links = [
  { path: "/", name: "Chat" },
  { path: "/new", name: "New thread" },
  { path: "/pull-requests", name: "Pull requests" },
  { path: "/issues", name: "Issues" },
  { path: "/workflows", name: "Workflows" },
  { path: "/usage", name: "Usage" },
  { path: "/settings", name: "Settings" },
];

export default function layoutApp(context: AppContext) {
  const { bau, css, config, router } = context;
  const { div, nav, a, main } = bau.tags;

  const className = css`
    display: grid;
    grid-template-columns: 14rem 1fr;
    min-height: 100vh;
    & > nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 1rem;
      border-right: 1px solid var(--color-emphasis-200);
    }
    & > nav a[aria-current="page"] {
      font-weight: bold;
    }
    & > main {
      padding: 1rem;
    }
  `;

  // The link of the page shown; Settings for any settings page
  const current = (path: string) => () => {
    const { pathname } = router.location.val;
    return pathname == path || (path != "/" && pathname.startsWith(`${path}/`))
      ? "page"
      : "false";
  };

  function LayoutApp({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      { class: className },
      nav(
        { "aria-label": "Main" },
        links.map(({ path, name }) =>
          a(
            {
              href: `${config.base}${path}`,
              "aria-current": current(path),
            },
            name
          )
        )
      ),
      main(() => outlet.val)
    );
  }

  return { LayoutApp };
}
