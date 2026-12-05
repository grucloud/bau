import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import { createRoutes } from "./routes";
import boardStore from "./stores/boardStore";
import layoutApp from "./ui/layoutApp";

import "./style.css";

const config = {
  // "/bau/frontendmentor/kanban-task-management", without the trailing slash
  base: import.meta.env.BASE_URL.replace(/\/$/, ""),
};

const context = createContext({ config }) as AppContext;

context.stores = {
  board: boardStore(context),
};

// The router sets itself in the context, context.router, then creates the
// routes: the pages in the layout of the app
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    // The title of each page, the first one included
    context.router.on("show", ({ route }) => (document.title = `${route.title} · Kanban`));
    return createRoutes({ context, LayoutApp: layoutApp(context) });
  },
});
