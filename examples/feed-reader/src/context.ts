// The context given to every component factory: bau, css, the config, the
// refresher, announce, the toast functions and the stores. The stores hold
// the states, the rest is in the context.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";
import type { Refresher } from "./feeds/refresh";
import type { DataStore } from "./stores/dataStore";
import type { Toast } from "./toaster";
import type { ListStore } from "./stores/listStore";

export type Config = {
  // "/bau/frontendmentor/feed-reader", without the trailing slash
  base: string;
};

export type Stores = {
  // The feeds, categories, items, marks and preferences
  data: DataStore;
  // The last list shown
  list: ListStore;
};

// The context of bau-ui types config, stores and router as any
export type AppContext = Omit<Context, "config" | "stores" | "router"> & {
  config: Config;
  stores: Stores;
  // The location, a state; navigate("/all")
  router: Router;
  // Fetches the feeds into the data store
  refresher: Refresher;
  // Tells screen reader users what happened
  announce: (message: string) => void;
  showToast: (toast: Toast) => void;
  hideToast: () => void;
};
