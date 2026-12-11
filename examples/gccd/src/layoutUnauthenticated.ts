import { type State } from "@grucloud/bau";
import header from "./components/headerUnauthenticated";
import footer from "./components/footer";

import { type Context } from "@grucloud/bau-ui/context";

export default function layoutDefault(context: Context) {
  const { bau, css } = context;
  const { div } = bau.tags;

  const { HeaderUnauthenticated: Header } = header(context);
  const { Footer } = footer(context);

  // The page in its outlet, set by the router
  function LayoutUnauthenticated({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      {
        class: css`
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: auto 1fr auto;
          grid-template-areas:
            "header"
            "main"
            "footer";
          min-height: 100vh;
          min-width: 100vw;
        `,
      },
      Header(),
      div(
        {
          class: css`
            grid-area: main;
            margin: 1rem;
            display: grid;
            justify-content: center;
          `,
        },
        () => outlet.val
      ),
      Footer()
    );
  }

  return { LayoutUnauthenticated };
}
