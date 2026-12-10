import { describe, it, expect, beforeEach, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

// The items: a page, a sort; an item: its tab, under the items
history.replaceState({}, "", "/");
const created = [];
const page = (title) => {
  created.push(title);
  return { title: () => title, component: () => document.createTextNode(title) };
};
const container = document.createElement("main");
const router = BauRouter({
  context: { bau: Bau(), window },
  container,
  routes: () => [
    { path: "", action: () => page("home") },
    {
      path: "items",
      search: (raw) => ({ page: Number(raw.page ?? 1), sort: raw.sort ?? "name" }),
      action: ({ search }) => page(`items page ${search.page}`),
      children: [
        {
          path: "(?<id>\\d+)",
          search: (query) => ({ tab: query.tab ?? "info" }),
          action: ({ match, search }) => page(`item ${match.groups.id} ${search.tab}`),
        },
      ],
    },
    // Not found: any other path
    { path: ".*", action: () => page("not found") },
  ],
});

describe("search", () => {
  beforeEach(() => {
    router.navigate("/");
    created.length = 0;
  });
  afterAll(() => history.replaceState({}, "", "/"));

  it("validates the query of a route, with its defaults, keeps the other keys", () => {
    router.navigate("/items?page=3&q=bau");
    expect(router.location.val.search).toEqual({ page: 3, sort: "name", q: "bau" });
    expect(created).toEqual(["items page 3"]);
    // A child: its parent's query, then its own
    router.navigate("/items/7?tab=diff");
    expect(router.location.val.search).toEqual({ page: 1, sort: "name", tab: "diff" });
    expect(container.textContent).toBe("item 7 diff");
    // No search function: the query as it is
    router.navigate("/?a=1");
    expect(router.location.val.search).toEqual({ a: "1" });
  });

  it("navigates with a query: an object, or a function of the current one", () => {
    router.navigate("/items", { search: { page: 2, sort: undefined, q: null } });
    expect(window.location.search).toBe("?page=2");
    expect(container.textContent).toBe("items page 2");
    // The same path: the location changes, not the page
    router.navigate("", { search: (query) => ({ ...query, page: query.page + 1 }) });
    expect(window.location.pathname).toBe("/items");
    expect(window.location.search).toBe("?page=3&sort=name");
    expect(router.location.val.search.page).toBe(3);
    expect(created).toEqual(["items page 2"]);
    // No query left: no "?"
    router.navigate("/items", { search: {} });
    expect(window.location.href).toBe(`${window.location.origin}/items`);
  });

  it("resolves a path with its query", () => {
    expect(router.resolve({ pathname: "/items/1" }).title()).toBe("item 1 info");
    expect(router.resolve({ pathname: "/items", search: "?page=5" }).title()).toBe("items page 5");
    expect(router.resolve({ pathname: "/nowhere" }).title()).toBe("not found");
  });
});
