// The context given to every component factory: bau, css, the config, the
// stores and the router.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";
import type { AuthStore } from "./stores/authStore";

export type Config = {
  // "" at the root, without the trailing slash
  base: string;
};

export type Stores = {
  // Signed in or not: set by the root route
  auth: AuthStore;
};

// The context of bau-ui types config, stores and router as any
export type AppContext = Omit<Context, "config" | "stores" | "router"> & {
  config: Config;
  stores: Stores;
  // The location, a state; navigate("/settings/general")
  router: Router;
};
