// Listens to each page shown: moves the focus to the title of the page.

import type { Location } from "@grucloud/bau-router";
import type { AppContext } from "./context";

export const onShow = (context: AppContext) => {
  const { window } = context;
  const { document } = window;
  let first = true;

  return ({ to }: { to: Location }) => {
    // Move the focus to the title of the new view, for keyboard and screen
    // reader users; not on the first load, not while typing a search. The
    // page is loaded lazily: wait for its title.
    if (!first && !to.state.keepFocus) {
      let frames = 60;
      const focusTitle = () => {
        const heading = document.getElementById("view-title");
        if (heading) heading.focus({ preventScroll: true });
        else if (--frames) requestAnimationFrame(focusTitle);
      };
      requestAnimationFrame(focusTitle);
    }
    first = false;
  };
};
