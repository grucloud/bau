import BauRouter from "@grucloud/bau-router";
import globalStyle from "@grucloud/bau-ui/globalStyle";

import { initialScreenFadeOut } from "../../utils/initialScreenFadeOut";
import { createContext } from "../../utils/context";

import { layoutDefault } from "./layoutDefault";
import { createRoutes } from "./routes";

initialScreenFadeOut();

const config = { title: "My Admin App", base: "/admin" };
const context = createContext({ config });

globalStyle(context);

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
