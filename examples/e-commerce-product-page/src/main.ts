import { createContext } from "@grucloud/bau-ui/context";
import BauRouter from "@grucloud/bau-router";
import { layoutDefault } from "./layoutDefault";
import { createRoutes } from "./routes";
import "./style.css";

const config = { base: "/bau/frontendmentor/e-commerce-product-page" };

const context = createContext({ config });
const { bau } = context;

const cartState = bau.state<CartItem[]>([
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
    return createRoutes(context, {
      cartState,
      LayoutDefault: layoutDefault(context, { cartState }).LayoutDefault,
    });
  },
});
