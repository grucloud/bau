import globalStyle from "@grucloud/bau-ui/globalStyle/globalStyle.js";
import { assign, get, pipe, tap } from "riocuru";

import header from "../views/Header.js";
import footer from "../views/Footer.js";
import landingPage from "./LandingPage.js";

export default pipe(
  tap(globalStyle),
  tap(({ createGlobalStyles }) => {
    createGlobalStyles`
img  {
  max-width: 100%;
}`;
  }),
  assign({
    className: ({ css }) => css`
      display: grid;
      justify-content: space-between;
      grid-template-columns: minmax(15%, 200px) minmax(50%, 70%) minmax(
          20%,
          350px
        );
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "header header header"
        "main main main"
        "footer footer footer";
      min-height: 100vh;
    `,
    Header: pipe(header, get("Header")),
    Footer: pipe(footer, get("Footer")),
    LandingPage: pipe(landingPage, get("LandingPage")),
  }),
  ({
    bau: {
      tags: { div },
    },
    className,
    Header,
    Footer,
    LandingPage,
  }) => ({
    Layout: () =>
      div(
        {
          class: className,
        },
        Header(),
        LandingPage({}),
        Footer()
      ),
  })
);
