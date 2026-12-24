import drillDownMenu from "@grucloud/bau-ui/drillDownMenu/drillDownMenu.js";
import { assign, get, pipe } from "riocuru";

export default pipe(
  assign({ DrillDownMenu: pipe(drillDownMenu, get("DrillDownMenu")) }),
  ({
    bau: {
      tags: { div },
    },
    css,
    DrillDownMenu,
  }) => ({
    NavBar: ({ tree, pathnameState }) =>
      div(
        {
          class: css`
            grid-area: navbar;
            padding-right: 0.5rem;
            position: sticky;
            top: calc(var(--header-height));
            align-self: start;
            background-color: var(--background-color);
            max-height: calc(100vh - var(--header-height));
            overflow-y: scroll;
          `,
        },
        DrillDownMenu({
          tree,
          pathnameState,
        })
      ),
  })
);
