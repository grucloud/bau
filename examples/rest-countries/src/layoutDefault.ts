import { type State } from "@grucloud/bau";
import { type Context } from "@grucloud/bau-ui/context";
import { header } from "./header";

export const layoutDefault = (context: Context) => {
  const { bau, css } = context;
  const { div } = bau.tags;
  const { Header } = header(context);

  // The page in its outlet, set by the router
  function LayoutDefault({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      {
        class: css`
          display: flex;
          min-width: 100vw;
          min-height: 100vh;
          flex-direction: column;
        `,
      },
      Header(),
      div({ style: "flex-grow: 1" }, () => outlet.val)
    );
  }

  return { LayoutDefault };
};
