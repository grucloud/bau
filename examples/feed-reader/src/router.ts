// Hash based routes: they work on any static host, without server rewrites.
//
//   #/                  landing page
//   #/all               all items
//   #/digest            what's new since the last visit
//   #/saved             saved items
//   #/category/<name>   items of a category
//   #/feed/<id>         items of a feed
//   #/item/<id>         reader view
//   #/search?q=<query>  search
//   #/feeds             manage feeds, categories, OPML

import type { Context } from "@grucloud/bau-ui/context";

export type Route =
  | { name: "landing" }
  | { name: "all" }
  | { name: "digest" }
  | { name: "saved" }
  | { name: "category"; category: string }
  | { name: "feed"; feedId: string }
  | { name: "item"; itemId: string }
  | { name: "search"; query: string }
  | { name: "feeds" }
  | { name: "notFound" };

export const parseHash = (hash: string): Route => {
  const [path, search = ""] = hash.replace(/^#\/?/, "").split("?");
  const [name, ...rest] = path.split("/");
  const arg = decodeURIComponent(rest.join("/"));
  switch (name) {
    case "":
      return { name: "landing" };
    case "all":
      return { name: "all" };
    case "digest":
      return { name: "digest" };
    case "saved":
      return { name: "saved" };
    case "feeds":
      return { name: "feeds" };
    case "category":
      return { name: "category", category: arg };
    case "feed":
      return arg ? { name: "feed", feedId: arg } : { name: "notFound" };
    case "item":
      return arg ? { name: "item", itemId: arg } : { name: "notFound" };
    case "search":
      return { name: "search", query: new URLSearchParams(search).get("q") ?? "" };
    default:
      return { name: "notFound" };
  }
};

export const href = (route: Route): string => {
  switch (route.name) {
    case "landing":
      return "#/";
    case "category":
      return `#/category/${encodeURIComponent(route.category)}`;
    case "feed":
      return `#/feed/${encodeURIComponent(route.feedId)}`;
    case "item":
      return `#/item/${encodeURIComponent(route.itemId)}`;
    case "search":
      return route.query ? `#/search?${new URLSearchParams({ q: route.query })}` : "#/search";
    default:
      return `#/${route.name}`;
  }
};

export const createRouter = ({ bau, window }: Context) => {
  let current = parseHash(window.location.hash);
  const route = bau.state<Route>(current);
  // The current route without subscribing to it, for code run while
  // rendering that must not re-render on navigation. A plain object: the
  // value of a bau state is a proxy, reading one of its properties while
  // rendering subscribes to the state.

  const set = (value: Route) => {
    current = value;
    route.val = value;
  };
  window.addEventListener("hashchange", () => set(parseHash(window.location.hash)));
  const navigate = (to: Route, { replace = false } = {}) => {
    const target = href(to);
    if (replace) {
      window.history.replaceState(null, "", target);
      set(parseHash(target));
    } else if (window.location.hash != target) {
      window.location.hash = target;
    }
  };
  return { route, current: () => current, navigate };
};

export type Router = ReturnType<typeof createRouter>;
