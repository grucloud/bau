import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import { createRefresher } from "./feeds/refresh";
import { onShow } from "./onShow";
import announcer from "./announcer";
import { createRoutes } from "./routes";
import dataStore from "./stores/dataStore";
import listStore from "./stores/listStore";
import toaster from "./toaster";
import layoutApp from "./ui/layoutApp";

import "./tokens.css";
import "./style.css";

const config = {
  // "/bau/frontendmentor/feed-reader", without the trailing slash
  base: import.meta.env.BASE_URL.replace(/\/$/, ""),
};

const context = createContext({ config }) as AppContext;

context.stores = {
  data: dataStore(context),
  list: listStore(context),
};
context.refresher = createRefresher(context.stores.data);
context.announce = announcer(context);
const { showToast, hideToast } = toaster(context);
context.showToast = showToast;
context.hideToast = hideToast;

// The router sets itself in the context, context.router, then creates the
// routes, and the layout of the app
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    // The title and the focus of each page, the first one included
    context.router.on("show", onShow(context));
    return createRoutes({ context, LayoutApp: layoutApp(context).LayoutApp });
  },
});

// Save before leaving
window.addEventListener("pagehide", () => context.stores.data.saveNow());
