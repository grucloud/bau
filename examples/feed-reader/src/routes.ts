// The route tree: the single source of truth of the urls of the app.
// bau-router joins the paths of a route and its parents with "/" into a
// regex; named groups are the props of the component. Each component is a
// module of ui/, loaded on demand.

import type { Layout } from "@grucloud/bau-router";
import lazy from "@grucloud/bau-ui/lazy";
import type { AppContext } from "./context";
import { feedTitle } from "./stores/dataStore";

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

export const createRoutes = ({ context, LayoutApp }: { context: AppContext; LayoutApp: Layout }) => {
  const { data } = context.stores;
  const { Lazy } = lazy(context);

  return [
    {
      // The landing page, without the layout of the app
      path: "",
      action: () => ({
        title: () => "Your front page for tech content · Frontpage",
        component: () => Lazy({ getModule: () => import("./ui/pageLanding"),
        name: "PageLanding" }),
      }),
    },
    {
      // The other pages, in the layout of the app
      path: "",
      layout: LayoutApp,
      children: [
        {
          path: "all",
          action: () => ({
            title: () => "All items · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageAllItems"),
            name: "PageAllItems" }),
          }),
        },
        {
          path: "digest",
          action: () => ({
            title: () => "Digest · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageDigest"),
            name: "PageDigest" }),
          }),
        },
        {
          path: "saved",
          action: () => ({
            title: () => "Saved · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageSaved"),
            name: "PageSaved" }),
          }),
        },
        {
          path: "feeds",
          action: () => ({
            title: () => "Feeds · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageManage"),
            name: "PageManage" }),
          }),
        },
        {
          // The feeds without a category
          path: "category",
          action: () => ({
            title: () => "Uncategorized · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageCategory"),
            name: "PageCategory" }),
          }),
          children: [
            {
              path: "(?<category>[^/]+)",
              action: ({ match }: Match) => {
                const props = decode(match.groups);
                return {
                  title: () => `${props.category} · Frontpage`,
                  component: () => Lazy({ getModule: () => import("./ui/pageCategory"),
                  name: "PageCategory", props }),
                };
              },
            },
          ],
        },
        {
          path: "feed",
          children: [
            {
              path: "(?<feedId>[^/]+)",
              action: ({ match }: Match) => {
                const props = decode(match.groups);
                const feed = data.getFeed(props.feedId);
                return {
                  title: () => `${feed ? feedTitle(feed) : "Feed"} · Frontpage`,
                  component: () => Lazy({ getModule: () => import("./ui/pageFeedView"),
                  name: "PageFeedView", props }),
                };
              },
            },
          ],
        },
        {
          path: "item",
          children: [
            {
              path: "(?<itemId>[^/]+)",
              action: ({ match }: Match) => {
                const props = decode(match.groups);
                return {
                  title: () => `${data.findItem(props.itemId)?.title ?? "Article"} · Frontpage`,
                  component: () => Lazy({ getModule: () => import("./ui/pageReader"),
                  name: "PageReader", props }),
                };
              },
            },
          ],
        },
        {
          path: "search",
          action: () => ({
            title: () => "Search · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageSearch"),
            name: "PageSearch" }),
          }),
          children: [
            {
              path: "(?<query>[^/]+)",
              action: ({ match }: Match) => {
                const props = decode(match.groups);
                return {
                  title: () => `Search: ${props.query} · Frontpage`,
                  component: () => Lazy({ getModule: () => import("./ui/pageSearch"),
                  name: "PageSearch", props }),
                };
              },
            },
          ],
        },
        {
          // Any other path
          path: ".*",
          action: () => ({
            title: () => "Not found · Frontpage",
            component: () => Lazy({ getModule: () => import("./ui/pageNotFound"),
            name: "PageNotFound" }),
          }),
        },
      ],
    },
  ];
};
