// The routes: the first board at the root, a board at /board/<id>. The pages
// are loaded on demand.

import lazy from "@grucloud/bau-ui/lazy";
import type { AppContext } from "./context";

type Match = { match: RegExpMatchArray };

export const createRoutes = ({ context }: { context: AppContext }) => {
  const { board: boardStore } = context.stores;
  const Lazy = lazy(context);

  return [
    {
      path: "",
      action: () => ({
        title: boardStore.boards.val[0]?.name ?? "Kanban",
        component: () => Lazy({ getModule: () => import("./ui/pageBoard") }),
      }),
    },
    {
      path: "board",
      action: () => ({
        title: "Page not found",
        component: () => Lazy({ getModule: () => import("./ui/pageNotFound") }),
      }),
      children: [
        {
          path: "(?<boardId>[^/]+)",
          action: ({ match }: Match) => {
            const boardId = decodeURIComponent(match.groups!.boardId);
            return {
              title: boardStore.getBoard(boardId)?.name ?? "Board not found",
              component: () => Lazy({ getModule: () => import("./ui/pageBoard"), props: { boardId } }),
            };
          },
        },
      ],
    },
  ];
};

export const createNotFoundRoute = ({ context }: { context: AppContext }) => {
  const Lazy = lazy(context);
  return {
    title: "Page not found",
    component: () => Lazy({ getModule: () => import("./ui/pageNotFound") }),
  };
};
