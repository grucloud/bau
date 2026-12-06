// The context given to every component factory: bau, css and the router.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";

// The context of bau-ui types router as any
export type AppContext = Omit<Context, "router"> & {
  // The location, a state, with the query: the filters of the table
  router: Router;
};
