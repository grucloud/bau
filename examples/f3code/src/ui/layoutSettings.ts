// The layout of the settings: the list of the settings pages, and the page.

import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";
import { settingsPages } from "../settingsPages";

export default function layoutSettings(context: AppContext) {
  const { bau, css, config, router } = context;
  const { section, nav, a, div } = bau.tags;

  const className = css`
    display: grid;
    grid-template-columns: 14rem 1fr;
    gap: 1rem;
    & > nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    & > nav a[aria-current="page"] {
      font-weight: bold;
    }
  `;

  function LayoutSettings({ outlet }: { outlet: State<HTMLElement> }) {
    return section(
      { class: className },
      nav(
        { "aria-label": "Settings" },
        settingsPages.map(({ path, name }) =>
          a(
            {
              href: `${config.base}/settings/${path}`,
              "aria-current": () =>
                router.location.val.pathname == `/settings/${path}`
                  ? "page"
                  : "false",
            },
            name
          )
        )
      ),
      div(() => outlet.val)
    );
  }

  return { LayoutSettings };
}
