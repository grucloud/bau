import { type Layout } from "@grucloud/bau-router";
import { type Context } from "@grucloud/bau-ui/context";
import productPage from "./productPage";
import { type State } from "@grucloud/bau";

export const createRoutes = (
  context: Context,
  {
    cartState,
    LayoutDefault,
  }: { cartState: State<CartItem[]>; LayoutDefault: Layout }
) => {
  const { bau } = context;
  const { div } = bau.tags;
  const { ProductPage } = productPage(context, { cartState });

  return [
    {
      // The pages in the layout, with the header and the cart
      path: "",
      layout: LayoutDefault,
      children: [
        {
          path: "",
          action: () => ({
            title: () => "Product - E-commerce Product Page",
            component: () => ProductPage(),
          }),
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: () => "Page Not Found - E-commerce Product Page",
            component: () => div("Not Found"),
          }),
        },
      ],
    },
  ];
};
