// The context given to every component factory: bau, css, the config and the
// stores.

import type { Context } from "@grucloud/bau-ui/context";
import type { BoardStore } from "./stores/boardStore";
import type { RouterStore } from "./stores/routerStore";

export type Config = {
  // "/bau/frontendmentor/kanban-task-management", without the trailing slash
  base: string;
};

export type Stores = {
  // The boards, their columns and tasks
  board: BoardStore;
  // The current path
  router: RouterStore;
};

// The context of bau-ui types config and stores as any
export type AppContext = Omit<Context, "config" | "stores"> & {
  config: Config;
  stores: Stores;
  // Goes to a path of the app, like "/board/roadmap"
  navigate: (path: string) => void;
  // Opens the boards menu of the mobile header: set by the layout
  openBoardsMenu: () => void;
};
