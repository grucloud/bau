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
  const { div } = context.bau.tags;
  const ProductPage = productPage(context, { cartState });

  return [
    {
      // The pages in the layout, with the header and the cart
      path: "",
      layout: LayoutDefault,
      children: [
        {
          path: "",
          action: () => ({
            title: "Product",
            component: () => ProductPage(),
          }),
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: "Page Not Found",
            component: () => div("Not Found"),
          }),
        },
      ],
    },
  ];
};
