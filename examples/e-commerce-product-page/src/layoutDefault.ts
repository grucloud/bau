import { type Context } from "@grucloud/bau-ui/context";
import { type State } from "@grucloud/bau";

import { header } from "./header";
import cart from "./cart";

export const layoutDefault = (
  context: Context,
  { cartState }: { cartState: State<CartItem[]> }
) => {
  const { bau, css } = context;
  const { div } = bau.tags;
  const { Header } = header(context, { cartState });
  const { Cart } = cart(context, { cartState });

  // The page in its outlet, set by the router
  function LayoutDefault({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      {
        class: css`
          display: grid;
          margin: auto;
          max-width: 1000px;
          min-height: 100vh;
        `,
      },
      Header(),
      Cart(),
      div({ style: "flex-grow: 1" }, () => outlet.val)
    );
  }

  return { LayoutDefault };
};
