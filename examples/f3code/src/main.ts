import BauRouter from "@grucloud/bau-router";
import { createContext } from "@grucloud/bau-ui/context";
import type { AppContext } from "./context";
import { createRoutes } from "./routes";
import authStore from "./stores/authStore";
import layoutApp from "./ui/layoutApp";
import layoutSettings from "./ui/layoutSettings";

const config = {
  // "" at the root, without the trailing slash
  base: import.meta.env.BASE_URL.replace(/\/$/, ""),
};

const context = createContext({ config }) as AppContext;

context.stores = {
  auth: authStore(context),
};

// The router sets itself in the context, context.router, then creates the
// routes: the layouts take it from there
BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    // The title of each page, the first one included
    context.router.on(
      "show",
      ({ route }) => (document.title = `${route.title} · F3 Code`)
    );
    return createRoutes({
      context,
      LayoutApp: layoutApp(context),
      LayoutSettings: layoutSettings(context),
    });
  },
});
