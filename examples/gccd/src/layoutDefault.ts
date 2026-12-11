import { type State } from "@grucloud/bau";
//import animate from "@grucloud/bau-ui/animate";

import header from "./components/header";
import footer from "./components/footer";
import navBarMenu from "./components/navbarMenu";

import { type Context } from "@grucloud/bau-ui/context";

export const layoutDefault = (context: Context) => {
  const { bau, css } = context;
  const { div } = bau.tags;

  // const { Animate } = animate(context);
  const { Header } = header(context);
  const { NavBarMenu } = navBarMenu(context);
  const { Footer } = footer(context);

  //const animation = (reverse = "") => `${fadeIn} ease-in-out 0.5s ${reverse}`;

  // The page in its outlet, set by the router
  function LayoutDefault({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      {
        class: css`
          display: grid;
          grid-template-columns: auto 1fr;
          grid-template-rows: auto 1fr auto;
          grid-template-areas:
            "header header"
            "navbar main"
            "footer footer";
          min-height: 100vh;
          min-width: 100vw;
        `,
      },
      Header(),
      NavBarMenu(),
      div(
        {
          class: css`
            grid-area: main;
            display: grid;
            overflow-y: scroll;
          `,
        },
        () => outlet.val
      ),
      // Animate(
      //   {
      //     class: css`
      //       grid-area: main;
      //       margin: 1rem;
      //       display: grid;
      //       justify-content: center;
      //     `,
      //     animationHide: () => animation(),
      //     animationShow: () => animation("reverse"),
      //   },
      //   () => outlet.val
      // ),
      Footer()
    );
  }

  return { LayoutDefault };
};
