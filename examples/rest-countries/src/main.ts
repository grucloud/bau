import { createContext } from "@grucloud/bau-ui/context";
import BauRouter, { type RouteResult } from "@grucloud/bau-router";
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
    // The title of each page, the first one included
    context.router.on(
      "show",
      ({ route }: { route: RouteResult }) =>
        (document.title = `${route.title} - Rest Countries`)
    );
    return createRoutes({ context, LayoutDefault: layoutDefault(context) });
  },
});
