import { createContext } from "@grucloud/bau-ui/context";
import BauRouter from "@grucloud/bau-router";
import { layoutDefault } from "./layoutDefault";
import { createRoutes } from "./routes";
import "./style.css";

const config = { base: "/bau/frontendmentor/rest-countries" };

const context = createContext({ config });

BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    return createRoutes({
      context,
      LayoutDefault: layoutDefault(context).LayoutDefault,
    });
  },
});
