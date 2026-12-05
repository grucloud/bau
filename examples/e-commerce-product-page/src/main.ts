import { createContext } from "@grucloud/bau-ui/context";
import BauRouter, { type RouteResult } from "@grucloud/bau-router";
import { layoutDefault } from "./layoutDefault";
import { createRoutes } from "./routes";
import "./style.css";

const config = { base: "/bau/frontendmentor/e-commerce-product-page" };

const context = createContext({ config });

const cartState = context.bau.state<CartItem[]>([
  // {
  //   name: "Fall Limited Edition Sneakers",
  //   price: 125,
  //   quantity: 2,
  //   thumbnail: "./assets/images/image-product-1-thumbnail.jpg",
  // },
]);

BauRouter({
  context,
  base: config.base,
  container: document.getElementById("app")!,
  routes: () => {
    // The title of each page, the first one included
    context.router.on(
      "show",
      ({ route }: { route: RouteResult }) =>
        (document.title = `${route.title} - E-commerce Product Page`)
    );
    return createRoutes(context, {
      cartState,
      LayoutDefault: layoutDefault(context, { cartState }),
    });
  },
});
