import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, h1 } = bau.tags;
const page = (title) => ({ title: () => title, component: () => h1(title) });

// What happened, in order: the event, the paths, the page in the container
const events = [];
const shown = () => container.textContent;
const pathOf = (location) => location?.pathname;

history.replaceState(null, "", "/");
const container = div();
const context = { bau, window };
const router = BauRouter({
  context,
  container,
  routes: () => {
    // In routes(), the router is in the context: the first page is heard
    context.router.on("show", ({ from, to, route }) =>
      events.push(["show", pathOf(from), pathOf(to), route.title(), shown()])
    );
    return [
      { path: "", action: () => page("home") },
      { path: "about", action: () => page("about") },
      { path: "old", redirect: "/about" },
      { path: ".*", action: () => page("not found") },
    ];
  },
});
const stopLeave = router.on("leave", ({ from, to }) =>
  // The page left is still shown
  events.push(["leave", pathOf(from), pathOf(to), shown()])
);

describe("events", () => {
  afterAll(() => history.replaceState(null, "", "/"));

  it("shows the first page: no page left", () => {
    expect(events).toEqual([
      ["show", undefined, "/", "home", "home"],
    ]);
  });

  it("leaves the page before it is replaced, shows the new one", () => {
    events.length = 0;
    router.navigate("/about");
    expect(events).toEqual([
      ["leave", "/", "/about", "home"],
      ["show", "/", "/about", "about", "about"],
    ]);
  });

  it("a redirect: the page shown is the one redirected to", () => {
    router.navigate("/");
    events.length = 0;
    router.navigate("/old");
    expect(events).toEqual([
      ["leave", "/", "/about", "home"],
      ["show", "/", "/about", "about", "about"],
    ]);
  });

  it("another query of the page is not another page", () => {
    events.length = 0;
    router.navigate("?tab=2");
    expect(router.location.val.search.tab).toBe("2");
    expect(events).toEqual([]);
  });

  it("refresh shows the page again", () => {
    events.length = 0;
    router.refresh();
    expect(events.map(([event, from, to]) => [event, from, to])).toEqual([
      ["leave", "/about", "/about"],
      ["show", "/about", "/about"],
    ]);
  });

  it("back", async () => {
    router.navigate("/");
    events.length = 0;
    history.back();
    // happy-dom fires the popstate later
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(events.map(([event, from, to]) => [event, from, to])).toEqual([
      ["leave", "/", "/about"],
      ["show", "/", "/about"],
    ]);
  });

  it("a listener navigating: the newer page is shown", () => {
    router.navigate("/");
    const stop = router.on(
      "leave",
      ({ to }) => to.pathname == "/nowhere" && router.navigate("/about")
    );
    events.length = 0;
    router.navigate("/nowhere");
    stop();
    expect(router.location.val.pathname).toBe("/about");
    expect(shown()).toBe("about");
    // Heard once, for the page shown
    expect(events.filter(([event]) => event == "show").map(([, from, to]) => [from, to])).toEqual([
      ["/", "/about"],
    ]);
    // A show listener navigating: the others hear the newer page only
    const stopShow = router.on(
      "show",
      ({ to }) => to.pathname == "/nowhere" && router.navigate("/")
    );
    const heard = [];
    const stopHeard = router.on("show", ({ to }) => heard.push(to.pathname));
    router.navigate("/nowhere");
    stopShow();
    stopHeard();
    expect(heard).toEqual(["/"]);
    expect(shown()).toBe("home");
  });

  it("removes a listener", () => {
    stopLeave();
    events.length = 0;
    router.navigate("/nowhere");
    expect(events.map(([event]) => event)).toEqual(["show"]);
  });
});
