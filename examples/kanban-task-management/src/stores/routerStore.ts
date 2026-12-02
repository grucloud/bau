import type { Context } from "@grucloud/bau-ui/context";

// The current path within the app, without the base: "/board/roadmap".
export default function routerStore(context: Context) {
  const { window, bau, config } = context;
  return {
    // Set by onLocationChange
    pathname: bau.state(window.location.pathname.replace(config.base, "") || "/"),
  };
}

export type RouterStore = ReturnType<typeof routerStore>;
