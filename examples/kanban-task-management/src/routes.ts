// The routes: the first board at the root, a board at /board/<id>, and the
// page not found for any other path. The pages are loaded on demand.

import type { Layout } from "@grucloud/bau-router";
import lazy from "@grucloud/bau-ui/lazy";
import type { AppContext } from "./context";

type Match = { match: RegExpMatchArray };

export const createRoutes = ({ context, LayoutApp }: { context: AppContext; LayoutApp: Layout }) => {
  const { board: boardStore } = context.stores;
  const { Lazy } = lazy(context);

  return [
    {
      // All the pages in the layout of the app
      path: "",
      layout: LayoutApp,
      children: [
        {
          path: "",
          action: () => ({
            title: () => `${boardStore.boards.val[0]?.name ?? "Kanban"} · Kanban`,
            component: () => Lazy({ getModule: () => import("./ui/pageBoard"),
            name: "PageBoard" }),
          }),
        },
        {
          path: "board",
          children: [
            {
              path: "(?<boardId>[^/]+)",
              action: ({ match }: Match) => {
                const boardId = decodeURIComponent(match.groups!.boardId);
                return {
                  title: () => `${boardStore.getBoard(boardId)?.name ?? "Board not found"} · Kanban`,
                  component: () => Lazy({ getModule: () => import("./ui/pageBoard"),
                  name: "PageBoard", props: { boardId } }),
                };
              },
            },
          ],
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: () => "Page not found · Kanban",
            component: () => Lazy({ getModule: () => import("./ui/pageNotFound"),
            name: "PageNotFound" }),
          }),
        },
      ],
    },
  ];
};
