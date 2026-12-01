// The route tree: the single source of truth of the urls of the app.
// bau-router joins the paths of a route and its parents with "/" into a
// regex; named groups are the props of the page. Each page is a module
// loaded on demand.

import type { Context } from "@grucloud/bau-ui/context";
import lazy from "@grucloud/bau-ui/lazy";
import type { App } from "./app";
import { feedTitle } from "./store";

// The named groups of the match, decoded: "Backend%20%26%20DevOps" -> "Backend & DevOps"
const decode = (groups: Record<string, string | undefined> = {}) =>
  Object.fromEntries(
    Object.entries(groups).map(([key, value = ""]) => {
      try {
        return [key, decodeURIComponent(value)];
      } catch {
        return [key, value];
      }
    }),
  );

type Match = { match: RegExpMatchArray };

export const createRoutes = ({ context, LayoutLanding }: { context: Context; LayoutLanding: any }) => {
  const { store }: App = context.stores.app;
  const Lazy = lazy(context);

  return [
    {
      path: "",
      action: () => ({
        title: "Your front page for tech content",
        component: () => Lazy({ getModule: () => import("./pages/landingPage") }),
        Layout: LayoutLanding,
      }),
    },
    {
      path: "all",
      action: () => ({
        title: "All items",
        component: () => Lazy({ getModule: () => import("./pages/allItemsPage") }),
      }),
    },
    {
      path: "digest",
      action: () => ({
        title: "Digest",
        component: () => Lazy({ getModule: () => import("./pages/digestPage") }),
      }),
    },
    {
      path: "saved",
      action: () => ({
        title: "Saved",
        component: () => Lazy({ getModule: () => import("./pages/savedPage") }),
      }),
    },
    {
      path: "feeds",
      action: () => ({
        title: "Feeds",
        component: () => Lazy({ getModule: () => import("./pages/feedsPage") }),
      }),
    },
    {
      // The feeds without a category
      path: "category",
      action: () => ({
        title: "Uncategorized",
        component: () => Lazy({ getModule: () => import("./pages/categoryPage") }),
      }),
      children: [
        {
          path: "(?<category>[^/]+)",
          action: ({ match }: Match) => {
            const props = decode(match.groups);
            return {
              title: props.category,
              component: () => Lazy({ getModule: () => import("./pages/categoryPage"), props }),
            };
          },
        },
      ],
    },
    {
      path: "feed",
      action: () => ({
        title: "Not found",
        component: () => Lazy({ getModule: () => import("./pages/notFoundPage") }),
      }),
      children: [
        {
          path: "(?<feedId>[^/]+)",
          action: ({ match }: Match) => {
            const props = decode(match.groups);
            const feed = store.getFeed(props.feedId);
            return {
              title: feed ? feedTitle(feed) : "Feed",
              component: () => Lazy({ getModule: () => import("./pages/feedPage"), props }),
            };
          },
        },
      ],
    },
    {
      path: "item",
      action: () => ({
        title: "Not found",
        component: () => Lazy({ getModule: () => import("./pages/notFoundPage") }),
      }),
      children: [
        {
          path: "(?<itemId>[^/]+)",
          action: ({ match }: Match) => {
            const props = decode(match.groups);
            return {
              title: store.findItem(props.itemId)?.title ?? "Article",
              component: () => Lazy({ getModule: () => import("./pages/itemPage"), props }),
            };
          },
        },
      ],
    },
    {
      path: "search",
      action: () => ({
        title: "Search",
        component: () => Lazy({ getModule: () => import("./pages/searchPage") }),
      }),
      children: [
        {
          path: "(?<query>[^/]+)",
          action: ({ match }: Match) => {
            const props = decode(match.groups);
            return {
              title: `Search: ${props.query}`,
              component: () => Lazy({ getModule: () => import("./pages/searchPage"), props }),
            };
          },
        },
      ],
    },
  ];
};

export const createNotFoundRoute = ({ context }: { context: Context }) => {
  const Lazy = lazy(context);
  return {
    title: "Not found",
    component: () => Lazy({ getModule: () => import("./pages/notFoundPage") }),
  };
};
