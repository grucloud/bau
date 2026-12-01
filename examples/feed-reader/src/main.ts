import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import { createApp } from "./app";
import { onLocationChange } from "./onLocationChange";
import { createNotFoundRoute, createRoutes } from "./routes";
import createShell from "./ui/shell";

import "./tokens.css";
import "./style.css";

const config = {
  // "/bau/frontendmentor/feed-reader", without the trailing slash
  base: import.meta.env.BASE_URL.replace(/\/$/, ""),
};

const context = createContext({ config });
const app = createApp(context);
context.stores = { app };

const LayoutLanding = ({ componentState }: { componentState: { val: HTMLElement | undefined } }) =>
  context.bau.tags.div(() => componentState.val ?? "");

BauRouter({
  routes: createRoutes({ context, LayoutLanding }),
  notFoundRoute: createNotFoundRoute({ context }),
  onLocationChange: onLocationChange({ context, LayoutDefault: createShell(app) }),
});

// Save before leaving
window.addEventListener("pagehide", () => app.store.saveNow());
