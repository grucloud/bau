// Called by bau-router at start and on each change of path: shows the page
// of the route in its layout.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";

export const onLocationChange = ({ context, LayoutDefault }: { context: Context; LayoutDefault: any }) => {
  const { bau, window, config, stores } = context;
  const componentState = bau.state<HTMLElement | undefined>(undefined);
  const pathnameState = stores.app.router.pathname;
  let CurrentLayout: any;
  let first = true;

  return ({ router }: { router: Router }) => {
    // The base, with or without its trailing slash, is the landing page
    const pathname = window.location.pathname.replace(config.base, "") || "/";
    const { title, component, Layout = LayoutDefault } = router.resolve({ pathname });
    if (CurrentLayout != Layout) {
      CurrentLayout = Layout;
      document.getElementById("app")?.replaceChildren(Layout({ componentState }));
    }
    const view: HTMLElement = component({});
    componentState.val = view;
    pathnameState.val = pathname;
    document.title = `${title} · Frontpage`;
    // Move the focus to the title of the new view, for keyboard and screen
    // reader users; not on the first load, not while typing a search. The
    // page is loaded lazily: wait for its title.
    const keepFocus = window.history.state?.keepFocus;
    if (!first && !keepFocus) {
      window.scrollTo(0, 0);
      let frames = 60;
      const focusTitle = () => {
        const heading = view.querySelector<HTMLElement>("#view-title");
        if (heading) heading.focus({ preventScroll: true });
        else if (--frames) requestAnimationFrame(focusTitle);
      };
      requestAnimationFrame(focusTitle);
    }
    first = false;
  };
};
