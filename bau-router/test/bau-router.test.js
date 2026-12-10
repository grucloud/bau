import { describe, it, expect, beforeEach, afterAll, vi } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter, { isRouterLink } from "../bau-router";

// A page: its title, and a component showing it
const page = (title) => ({ title: () => title, component: () => document.createTextNode(title) });

// One router for the file: it listens to the clicks on the document
const resolved = [];
const container = document.createElement("main");
const context = { bau: Bau(), window };
const router = BauRouter({
  context,
  container,
  routes: () => {
    // Added in routes(): hears the first page
    context.router.on("show", ({ route }) => resolved.push(route.title()));
    return [
      { path: "", action: () => page("home") },
      { path: "about", action: () => page("about") },
      {
        path: "items",
        action: () => page("items"),
        children: [
          { path: "([^/]+)", action: ({ match }) => page(`item ${decodeURIComponent(match[1])}`) },
        ],
      },
      // A path given as a RegExp, with a named group
      { path: /users\/(?<id>\d+)/, action: ({ match }) => page(`user ${match.groups.id}`) },
      // Not found: any other path
      { path: ".*", action: () => page("not found") },
    ];
  },
});
const titleOf = (pathname) => router.resolve({ pathname }).title();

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
  let lengthAtStart;
  beforeEach(() => {
    lengthAtStart = history.length;
    history.replaceState({}, "", "/");
    resolved.length = 0;
    document.body.replaceChildren();
  });
  afterAll(() => history.replaceState({}, "", "/"));

  it("resolves routes and nested routes", () => {
    expect(titleOf("/")).toBe("home");
    expect(titleOf("/about")).toBe("about");
    expect(titleOf("/items")).toBe("items");
    expect(titleOf("/items/a%20b")).toBe("item a b");
    expect(titleOf("/users/7")).toBe("user 7");
    expect(titleOf("/users/abc")).toBe("not found");
    expect(titleOf("/nowhere")).toBe("not found");
  });

  it("handles a click on an internal link", () => {
    expect(click(link({ href: "/about" }))).toBe(true);
    expect(window.location.pathname).toBe("/about");
    expect(resolved).toEqual(["about"]);
    // Shown, its title the title of the document
    expect(container.textContent).toBe("about");
    expect(document.title).toBe("about");
    expect(click(link({ href: "/items/42" }))).toBe(true);
    expect(resolved).toEqual(["about", "item 42"]);
  });

  it("navigates: a change of path shows its page, the location follows every change", () => {
    router.navigate("/about");
    router.navigate("?tab=2");
    expect(window.location.href).toBe(`${window.location.origin}/about?tab=2`);
    router.navigate("/about?tab=3#top", { replace: true, state: { keepFocus: true } });
    expect(router.location.val).toEqual({
      pathname: "/about",
      search: { tab: "3" },
      hash: "#top",
      state: { keepFocus: true },
    });
    router.navigate("/items/7");
    expect(resolved).toEqual(["about", "item 7"]);
    // Replaced: one entry for /about
    expect(history.length - lengthAtStart).toBe(3);
  });

  it("follows back and forward", () => {
    router.navigate("/about");
    router.navigate("/about?tab=2");
    history.replaceState({}, "", "/items/1");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(router.location.val.pathname).toBe("/items/1");
    expect(resolved).toEqual(["about", "item 1"]);
    // The same path: the location, not the page
    history.replaceState({}, "", "/items/1?page=2");
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(router.location.val.search).toEqual({ page: "2" });
    expect(resolved).toEqual(["about", "item 1"]);
  });

  it("a history changed by hand is not a navigation", () => {
    const before = router.location.val;
    history.pushState({}, "", "/about");
    expect(resolved).toEqual([]);
    expect(router.location.val).toBe(before);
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

  it("handles the relative links, and the anchors of another page", () => {
    const handled = [
      [{ href: "about" }],
      [{ href: "./items/1" }],
      [{ href: "?tab=2" }],
      [{ href: "/about#section" }],
      [{ href: "/about", target: "_self" }],
    ];
    for (const [attributes, init] of handled) {
      const anchor = link(attributes);
      const event = new MouseEvent("click", { button: 0, ...init });
      expect(isRouterLink(event, anchor), JSON.stringify(attributes)).toBe(true);
    }
  });

  it("leaves to the browser the backslashes, the alt key, an anchor of this page", () => {
    const leftAlone = [
      // Read as //example.com by the browser
      [{ href: "\\\\example.com/about" }],
      [{ href: "/\\example.com/about" }],
      [{ href: "/about" }, { altKey: true }],
      // On / already
      [{ href: "/#section" }],
    ];
    for (const [attributes, init] of leftAlone) {
      const anchor = link(attributes);
      const event = new MouseEvent("click", { button: 0, ...init });
      expect(isRouterLink(event, anchor), JSON.stringify([attributes, init])).toBe(false);
    }
  });

  it("leaves the absolute urls to the browser, whatever the scheme", () => {
    const { origin } = window.location;
    const absolute = [
      // The app's own origin: a page served by the server
      `${origin}/api/v1/auth/github`,
      `${origin.toUpperCase()}/about`,
      `blob:${origin}/123`,
      // Without an origin
      "tel:+123",
      "javascript:void(0)",
      "data:text/plain,hello",
      "web+app:about",
    ];
    for (const href of absolute) {
      const event = new MouseEvent("click", { button: 0 });
      expect(isRouterLink(event, link({ href })), href).toBe(false);
    }
  });

  it("a path with a colon is not an absolute url", () => {
    const event = new MouseEvent("click", { button: 0 });
    // A colon after a slash or a dot, or a scheme not starting with a letter
    for (const href of ["/time/10:30", "./a:b", "1a:b"]) {
      expect(isRouterLink(event, link({ href })), href).toBe(true);
    }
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

describe("isRouterLink", () => {
  beforeEach(() => {
    history.replaceState({}, "", "/");
    document.body.replaceChildren();
  });
  afterAll(() => history.replaceState({}, "", "/"));

  const isRouter = (attributes, init = {}) =>
    isRouterLink(new MouseEvent("click", { button: 0, ...init }), link(attributes));

  it("a click with the main button only", () => {
    expect(isRouter({ href: "/about" })).toBe(true);
    // Middle and right buttons, back and forward buttons
    for (const button of [1, 2, 3, 4]) {
      expect(isRouter({ href: "/about" }, { button }), `button ${button}`).toBe(false);
    }
  });

  it("a click already handled", () => {
    const event = new MouseEvent("click", { button: 0, cancelable: true });
    event.preventDefault();
    expect(isRouterLink(event, link({ href: "/about" }))).toBe(false);
  });

  it("a link opened in another browsing context", () => {
    for (const target of ["_blank", "_top", "_parent", "preview"]) {
      expect(isRouter({ href: "/about", target }), target).toBe(false);
    }
    expect(isRouter({ href: "/about", target: "" })).toBe(true);
  });

  it("a download link, with or without a file name", () => {
    expect(isRouter({ href: "/report", download: "" })).toBe(false);
    expect(isRouter({ href: "/report", download: "report.pdf" })).toBe(false);
  });

  it("no href, or an empty one", () => {
    expect(isRouter({})).toBe(false);
    expect(isRouter({ href: "" })).toBe(false);
  });

  it("the current page: handled, unless it is an anchor of it", () => {
    history.replaceState({}, "", "/about?tab=2");
    expect(isRouter({ href: "/about?tab=2" })).toBe(true);
    expect(isRouter({ href: "#section" })).toBe(false);
    expect(isRouter({ href: "/about?tab=2#section" })).toBe(false);
    expect(isRouter({ href: "?tab=2#section" })).toBe(false);
    // Another query or another path: another page, even with an anchor
    expect(isRouter({ href: "?tab=3#section" })).toBe(true);
    expect(isRouter({ href: "/about#section" })).toBe(true);
    expect(isRouter({ href: "/items#section" })).toBe(true);
  });

  it("relative paths resolved from the current page", () => {
    history.replaceState({}, "", "/items/1");
    expect(isRouter({ href: "2" })).toBe(true);
    expect(isRouter({ href: "../about" })).toBe(true);
    // Above the root is the root
    expect(isRouter({ href: "../../../about" })).toBe(true);
  });

  it("an absolute url with spaces around it is still absolute", () => {
    // The browser strips them before reading the url
    const { origin } = window.location;
    expect(isRouter({ href: ` ${origin}/api/v1/auth/github` })).toBe(false);
    expect(isRouter({ href: `\n${origin}/about ` })).toBe(false);
    expect(isRouter({ href: " /about " })).toBe(true);
  });
});

describe("a click on a link", () => {
  beforeEach(() => {
    history.replaceState({}, "", "/");
    resolved.length = 0;
    document.body.replaceChildren();
  });
  afterAll(() => history.replaceState({}, "", "/"));

  it("on an element inside the link is handled", () => {
    const anchor = link({ href: "/about" });
    const icon = document.createElement("span");
    anchor.append(icon);
    expect(click(icon)).toBe(true);
    expect(window.location.pathname).toBe("/about");
    expect(resolved).toEqual(["about"]);
  });

  it("scrolls to the top for another path, not for another query", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    click(link({ href: "/about" }));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0 });
    click(link({ href: "?tab=2" }));
    expect(window.location.search).toBe("?tab=2");
    expect(scrollTo).toHaveBeenCalledTimes(1);
    // Navigated: the same, unless asked not to
    router.navigate("/items");
    expect(scrollTo).toHaveBeenCalledTimes(2);
    router.navigate("/items/1", { resetScroll: false });
    expect(scrollTo).toHaveBeenCalledTimes(2);
    scrollTo.mockRestore();
  });

  it("outside a link is left alone", () => {
    const button = document.createElement("button");
    document.body.append(button);
    expect(click(button)).toBe(false);
    expect(resolved).toEqual([]);
  });
});
