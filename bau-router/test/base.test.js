import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

// An app served at /app: the router of the file, opened on /app/about
history.replaceState({}, "", "/app/about");
// The container shows the page
const container = document.createElement("main");
const page = (title) => ({ component: () => document.createTextNode(title) });
const router = BauRouter({
  context: { bau: Bau(), window },
  base: "/app",
  container,
  routes: () => [
    { path: "", action: () => page("home") },
    { path: "about", action: () => page("about") },
    // Not found: any other path
    { path: ".*", action: () => page("not found") },
  ],
});

describe("BauRouter served at a base", () => {
  afterAll(() => history.replaceState({}, "", "/"));

  it("gives the path without the base, navigates with it", () => {
    expect(container.textContent).toBe("about");
    expect(router.location.val.pathname).toBe("/about");
    router.navigate("/");
    expect(window.location.pathname).toBe("/app/");
    expect(router.location.val.pathname).toBe("/");
    // The base alone is the home page
    history.replaceState({}, "", "/app");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(router.location.val.pathname).toBe("/");
    expect(container.textContent).toBe("home");
    // Out of the base: the path as it is, even when it starts like it
    history.replaceState({}, "", "/apple");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(router.location.val.pathname).toBe("/apple");
    history.replaceState({}, "", "/other");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(router.location.val.pathname).toBe("/other");
    expect(container.textContent).toBe("not found");
  });

  it("leaves to the browser a link out of the base", () => {
    router.navigate("/about");
    const click = (href) => {
      const anchor = document.createElement("a");
      anchor.setAttribute("href", href);
      document.body.append(anchor);
      const event = new MouseEvent("click", { bubbles: true, cancelable: true });
      anchor.dispatchEvent(event);
      anchor.remove();
      return event.defaultPrevented;
    };
    // Another app of the origin, or a path starting like the base
    expect(click("/other/page")).toBe(false);
    expect(click("/apple")).toBe(false);
    expect(click("/app/")).toBe(true);
    expect(router.location.val.pathname).toBe("/");
  });

  it("the same url again is not a new entry", () => {
    router.navigate("/about");
    const { length } = history;
    router.navigate("/about");
    router.navigate("");
    expect(history.length).toBe(length);
    expect(router.location.val.pathname).toBe("/about");
  });
});
