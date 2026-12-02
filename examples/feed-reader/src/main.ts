import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import { createRefresher } from "./feeds/refresh";
import { onLocationChange } from "./onLocationChange";
import announcer from "./announcer";
import { createNotFoundRoute, createRoutes } from "./routes";
import dataStore from "./stores/dataStore";
import listStore from "./stores/listStore";
import routerStore from "./stores/routerStore";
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
  router: routerStore(context),
  list: listStore(context),
};
context.refresher = createRefresher(context.stores.data);
context.announce = announcer(context);
const { showToast, hideToast } = toaster(context);
context.showToast = showToast;
context.hideToast = hideToast;

const LayoutLanding = ({ componentState }: { componentState: { val: HTMLElement | undefined } }) =>
  context.bau.tags.div(() => componentState.val ?? "");

BauRouter({
  routes: createRoutes({ context, LayoutLanding }),
  notFoundRoute: createNotFoundRoute({ context }),
  onLocationChange: onLocationChange({ context, LayoutDefault: layoutApp(context) }),
});

// Save before leaving
window.addEventListener("pagehide", () => context.stores.data.saveNow());
