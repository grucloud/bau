import BauRouter from "@grucloud/bau-router";
import globalStyle from "@grucloud/bau-ui/globalStyle";

import { initialScreenFadeOut } from "./initialScreenFadeOut";
import { createContext } from "@grucloud/bau-ui/context";
import { layoutDefault } from "./layoutDefault";
import { createRoutes } from "./routes";
import { createStyles } from "./style.js";

initialScreenFadeOut();

const config = { title: "Bau", base: "/bau/bau-ui" };
const context = createContext({
  config,
});
const { bau } = context;
context.states = {
  drawerOpen: bau.state(true),
};

createStyles(context);

// The router sets the title of the document from the route
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app"),
  routes: () =>
    createRoutes({
      context,
      LayoutDefault: layoutDefault(context).LayoutDefault,
    }),
});
