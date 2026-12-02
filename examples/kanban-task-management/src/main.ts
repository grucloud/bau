import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import { onLocationChange } from "./onLocationChange";
import { createNotFoundRoute, createRoutes } from "./routes";
import boardStore from "./stores/boardStore";
import routerStore from "./stores/routerStore";
import layoutApp from "./ui/layoutApp";

import "./style.css";

const config = {
  // "/bau/frontendmentor/kanban-task-management", without the trailing slash
  base: import.meta.env.BASE_URL.replace(/\/$/, ""),
};

const context = createContext({ config }) as AppContext;

context.stores = {
  board: boardStore(context),
  router: routerStore(context),
};
context.navigate = (path: string) => window.history.pushState({}, "", `${config.base}${path}`);

BauRouter({
  routes: createRoutes({ context }),
  notFoundRoute: createNotFoundRoute({ context }),
  onLocationChange: onLocationChange({ context, LayoutDefault: layoutApp(context) }),
});
