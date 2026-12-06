// The context given to every component factory: bau, css, the config and the
// router.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";

export type Config = {
  // "" at the root, without the trailing slash
  base: string;
};

// The context of bau-ui types config and router as any
export type AppContext = Omit<Context, "config" | "router"> & {
  config: Config;
  // The location, a state; navigate("/settings/general")
  router: Router;
};
