// Called by bau-router at start and on each change of path: shows the page
// of the route in the layout.

import type { Router } from "@grucloud/bau-router";
import type { AppContext } from "./context";

export const onLocationChange = ({ context, LayoutDefault }: { context: AppContext; LayoutDefault: any }) => {
  const { bau, window, config, stores } = context;
  const componentState = bau.state<HTMLElement | undefined>(undefined);
  let CurrentLayout: any;

  return ({ router }: { router: Router }) => {
    const pathname = window.location.pathname.replace(config.base, "") || "/";
    const { title, component, Layout = LayoutDefault } = router.resolve({ pathname });
    if (CurrentLayout != Layout) {
      CurrentLayout = Layout;
      window.document.getElementById("app")?.replaceChildren(Layout({ componentState }));
    }
    componentState.val = component({});
    stores.router.pathname.val = pathname;
    window.document.title = `${title} · Kanban`;
  };
};
