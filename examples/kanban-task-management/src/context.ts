// The context given to every component factory: bau, css, the config and the
// stores.

import type { Router } from "@grucloud/bau-router";
import type { Context } from "@grucloud/bau-ui/context";
import type { BoardStore } from "./stores/boardStore";

export type Config = {
  // "/bau/frontendmentor/kanban-task-management", without the trailing slash
  base: string;
};

export type Stores = {
  // The boards, their columns and tasks
  board: BoardStore;
};

// The context of bau-ui types config, stores and router as any
export type AppContext = Omit<Context, "config" | "stores" | "router"> & {
  config: Config;
  stores: Stores;
  // The location, a state; navigate("/board/roadmap")
  router: Router;
  // Opens the boards menu of the mobile header: set by the layout
  openBoardsMenu: () => void;
};
