import { describe, it, expect, beforeEach, afterAll } from "vitest";

import BauRouter, { isRouterLink } from "../bau-router";

// One router for the file: it patches history.pushState and listens to the
// clicks on the document
const resolved = [];
const router = BauRouter({
  routes: [
    { path: "", action: () => "home" },
    { path: "about", action: () => "about" },
    {
      path: "items",
      action: () => "items",
      children: [{ path: "([^/]+)", action: ({ match }) => `item ${decodeURIComponent(match[1])}` }],
    },
  ],
  notFoundRoute: "not found",
  onLocationChange: ({ router }) =>
    resolved.push(router.resolve({ pathname: window.location.pathname })),
});

const link = (attributes) => {
  const anchor = document.createElement("a");
  for (const [name, value] of Object.entries(attributes)) anchor.setAttribute(name, value);
  anchor.textContent = "link";
  document.body.append(anchor);
  return anchor;
};

// Click a link, returns whether the router handled it
const click = (anchor, init = {}) => {
  const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0, ...init });
  // Keep the browser from following the link during the test
  const stop = (e) => e.preventDefault();
  let handled;
  document.addEventListener("click", (e) => (handled = e.defaultPrevented), { once: true });
  window.addEventListener("click", stop, { once: true });
  anchor.dispatchEvent(event);
  return handled;
};

describe("BauRouter", () => {
  beforeEach(() => {
    history.replaceState({}, "", "/");
    resolved.length = 0;
    document.body.replaceChildren();
  });
  afterAll(() => history.replaceState({}, "", "/"));

  it("resolves routes and nested routes", () => {
    expect(router.resolve({ pathname: "/" })).toBe("home");
    expect(router.resolve({ pathname: "/about" })).toBe("about");
    expect(router.resolve({ pathname: "/items" })).toBe("items");
    expect(router.resolve({ pathname: "/items/a%20b" })).toBe("item a b");
    expect(router.resolve({ pathname: "/nowhere" })).toBe("not found");
  });

  it("handles a click on an internal link", () => {
    expect(click(link({ href: "/about" }))).toBe(true);
    expect(window.location.pathname).toBe("/about");
    expect(resolved).toEqual(["about"]);
    expect(click(link({ href: "/items/42" }))).toBe(true);
    expect(resolved).toEqual(["about", "item 42"]);
  });

  it("pushState and replaceState notify a change of path only", () => {
    history.pushState({}, "", "/about");
    history.pushState({}, "", "/about?tab=2");
    history.replaceState({}, "", "/about?tab=3");
    history.replaceState({}, "", "/items/7");
    expect(resolved).toEqual(["about", "item 7"]);
  });

  it("leaves the other links to the browser", () => {
    const leftAlone = [
      // Another origin, other schemes
      [{ href: "https://example.com/about" }],
      [{ href: "mailto:someone@example.com" }],
      [{ href: "blob:https://example.com/123" }],
      [{ href: "//example.com/about" }],
      // Opened elsewhere
      [{ href: "/about", target: "_blank" }],
      [{ href: "/about", download: "" }],
      [{ href: "/about" }, { ctrlKey: true }],
      [{ href: "/about" }, { metaKey: true }],
      [{ href: "/about" }, { shiftKey: true }],
      [{ href: "/about" }, { button: 1 }],
      // An anchor of the current page, no href
      [{ href: "#section" }],
      [{}],
    ];
    for (const [attributes, init] of leftAlone) {
      const anchor = link(attributes);
      const event = new MouseEvent("click", { button: 0, ...init });
      expect(isRouterLink(event, anchor), JSON.stringify([attributes, init])).toBe(false);
    }
    expect(resolved).toEqual([]);
  });

  it("a click already handled is left alone", () => {
    const anchor = link({ href: "/about" });
    anchor.addEventListener("click", (event) => event.preventDefault());
    click(anchor);
    expect(window.location.pathname).toBe("/");
    expect(resolved).toEqual([]);
  });

  it("an absolute link, even to the same origin, is left to the browser", () => {
    // Like a social login, served by the server: /api/v1/auth/github
    expect(click(link({ href: `${window.location.origin}/about` }))).toBe(false);
    expect(window.location.pathname).toBe("/");
    expect(resolved).toEqual([]);
  });
});
