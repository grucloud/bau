import type { Context } from "@grucloud/bau-ui/context";

// The current path within the app, without the base:
// "/bau/frontendmentor/feed-reader/all" -> "/all".
// The base, with or without its trailing slash, is the landing page.
export default function routerStore(context: Context) {
  const { window, bau, config } = context;
  const pathnameOf = () => window.location.pathname.replace(config.base, "") || "/";

  return {
    // Set by onLocationChange
    pathname: bau.state(pathnameOf()),
  };
}

export type RouterStore = ReturnType<typeof routerStore>;
