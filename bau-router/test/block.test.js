import { describe, it, expect, beforeEach, afterAll, vi } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

// The pages created, by title
const created = [];
const page = (title) => ({
  title: () => title,
  component: () => {
    created.push(title);
    return document.createTextNode(title);
  },
});
const layouts = [];
const layout = ({ outlet }) => {
  layouts.push(outlet);
  const section = document.createElement("section");
  section.append(outlet.val);
  return section;
};
const preloads = [];

history.replaceState(null, "", "/");
const container = document.createElement("main");
const router = BauRouter({
  context: { bau: Bau(), window },
  container,
  routes: () => [
    { path: "", action: () => page("home") },
    { path: "edit", action: () => page("edit") },
    { path: "old", redirect: "/other" },
    {
      path: "",
      layout,
      preload: () => preloads.push("app"),
      children: [{ path: "other", preload: () => preloads.push("other"), action: () => page("other") }],
    },
    // Not found: any other path
    { path: ".*", action: () => page("not found") },
  ],
});

// A popstate of the history, its own and those of the moves back
const settle = () => new Promise((resolve) => setTimeout(resolve, 30));
const link = (href) => {
  const anchor = document.createElement("a");
  anchor.setAttribute("href", href);
  document.body.append(anchor);
  return anchor;
};

describe("block", () => {
  let dirty;
  let unblock;
  beforeEach(async () => {
    unblock?.();
    router.navigate("/edit");
    dirty = true;
    created.length = 0;
    document.body.replaceChildren();
  });
  afterAll(() => {
    unblock?.();
    history.replaceState({}, "", "/");
  });

  it("asks before leaving the page, stays if the user does", () => {
    const confirm = vi.fn(() => false);
    unblock = router.block({ when: () => dirty, confirm });
    router.navigate("/other");
    expect(router.location.val.pathname).toBe("/edit");
    link("/other").click();
    expect(router.location.val.pathname).toBe("/edit");
    expect(confirm).toHaveBeenCalledTimes(2);
    // Another query: the same page, not asked
    router.navigate("?tab=2");
    expect(router.location.val.search).toEqual({ tab: "2" });
    // Nothing to lose: not asked
    dirty = false;
    router.navigate("/other");
    expect(router.location.val.pathname).toBe("/other");
    expect(confirm).toHaveBeenCalledTimes(2);
  });

  it("leaves once the user agrees, asked once whatever the redirects", async () => {
    const confirm = vi.fn(() => true);
    unblock = router.block({ when: () => dirty, confirm });
    router.navigate("/old");
    expect(router.location.val.pathname).toBe("/other");
    expect(confirm).toHaveBeenCalledTimes(1);
    // A dialog: a promise
    router.navigate("/edit");
    unblock();
    unblock = router.block({ when: () => true, confirm: () => Promise.resolve(false) });
    router.navigate("/");
    await settle();
    expect(router.location.val.pathname).toBe("/edit");
    unblock();
    unblock = router.block({ when: () => true, confirm: () => Promise.resolve(true) });
    router.navigate("/");
    await settle();
    expect(router.location.val.pathname).toBe("/");
  });

  it("asks with the browser by default", () => {
    // Not in happy-dom
    const confirm = (window.confirm = vi.fn(() => false));
    unblock = router.block({ when: () => dirty });
    router.navigate("/other");
    expect(confirm).toHaveBeenCalledWith("Leave this page? Your changes will be lost.");
    expect(router.location.val.pathname).toBe("/edit");
    delete window.confirm;
  });

  it("puts back an entry left by back, then goes if the user agrees", async () => {
    router.navigate("/other");
    router.navigate("/edit");
    created.length = 0;
    let agree;
    unblock = router.block({
      when: () => dirty,
      confirm: () => new Promise((resolve) => (agree = resolve)),
    });
    history.back();
    await settle();
    // Put back, the page as it was
    expect(window.location.pathname).toBe("/edit");
    expect(created).toEqual([]);
    agree(true);
    await settle();
    expect(window.location.pathname).toBe("/other");
    expect(created).toEqual(["other"]);

    // Left with its page: the page shown sets its own. Refused: stays
    unblock = router.block({
      when: () => dirty,
      confirm: () => new Promise((resolve) => (agree = resolve)),
    });
    history.forward();
    await settle();
    expect(window.location.pathname).toBe("/other");
    agree(false);
    await settle();
    expect(window.location.pathname).toBe("/other");
    // Allowed at once
    unblock();
    unblock = router.block({ when: () => dirty, confirm: () => true });
    history.forward();
    await settle();
    expect(window.location.pathname).toBe("/edit");
    // Another query of the page: not asked
    router.navigate("?tab=1");
    history.back();
    await settle();
    expect(router.location.val.search).toEqual({});
  });

  it("an entry made by the browser keeps the count: back over it, blocked", async () => {
    router.navigate("/other");
    router.navigate("/edit");
    // A link to an anchor of the page: an entry without state, then popstate
    history.pushState(null, "", "/edit#section");
    window.dispatchEvent(new PopStateEvent("popstate"));
    router.navigate("/");
    unblock = router.block({ when: () => true, confirm: () => false });
    // Back to /other, three entries back: refused, put back where it was
    history.go(-3);
    await settle();
    expect(window.location.pathname).toBe("/");
    expect(router.location.val.pathname).toBe("/");
  });

  it("drops the blockers of a page once left", () => {
    const confirm = vi.fn(() => true);
    router.block({ when: () => dirty, confirm });
    router.navigate("/other");
    expect(confirm).toHaveBeenCalledTimes(1);
    // Gone with its page: not asked again
    router.navigate("/edit");
    expect(confirm).toHaveBeenCalledTimes(1);
    // Set by the page while it is created: kept
    router.refresh();
    expect(router.location.val.pathname).toBe("/edit");
  });

  it("asks the browser before the page is unloaded", () => {
    unblock = router.block({ when: () => dirty });
    const unload = () => {
      const event = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(unload()).toBe(true);
    dirty = false;
    expect(unload()).toBe(false);
  });
});

describe("refresh and preload", () => {
  it("creates the page again, its layouts kept", () => {
    router.navigate("/other");
    const outlets = layouts.length;
    created.length = 0;
    router.refresh();
    expect(created).toEqual(["other"]);
    expect(layouts.length).toBe(outlets);
  });

  it("preloads the routes of a link hovered or focused, once", () => {
    const anchor = link("/other");
    anchor.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    expect(preloads).toEqual(["app", "other"]);
    anchor.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    expect(preloads).toEqual(["app", "other"]);
    // Another origin, not a link: nothing
    link("https://example.com/other").dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    document.body.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    expect(preloads).toEqual(["app", "other"]);
  });
});
