import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, h1, section } = bau.tags;
const page = (title) => ({ title: () => title, component: () => h1(title) });
const settle = () => new Promise((resolve) => setTimeout(resolve, 10));

// What goes wrong, set by the tests
const fail = {};
let answer;

history.replaceState(null, "", "/");
const container = div();
const errors = [];
const router = BauRouter({
  context: { bau, window },
  container,
  routes: () => [
    { path: "", action: () => page("home") },
    { path: "about", action: () => page("about") },
    // A guard: throws, or answers later
    {
      path: "admin",
      redirect: () => {
        if (fail.redirect) throw fail.redirect;
        return answer;
      },
      action: () => page("admin"),
    },
    {
      path: "broken",
      action: () => {
        if (fail.action) throw fail.action;
        return {
          title: () => "broken",
          component: () => {
            if (fail.component) throw fail.component;
            return h1("broken");
          },
        };
      },
    },
    {
      path: "framed",
      layout: ({ outlet }) => {
        if (fail.layout) throw fail.layout;
        return section(() => outlet.val);
      },
      action: () => page("framed"),
    },
  ],
});
const stop = router.on("error", ({ error, to }) => errors.push([error.message, to.pathname]));

const expectFailed = (message, pathname) => {
  // The page stays, the url is the one that failed
  expect(container.textContent).toBe("home");
  expect(window.location.pathname).toBe(pathname);
  expect(errors).toEqual([[message, pathname]]);
};

describe("error", () => {
  afterAll(() => history.replaceState(null, "", "/"));

  const reset = () => {
    router.navigate("/");
    for (const key of Object.keys(fail)) delete fail[key];
    answer = undefined;
    errors.length = 0;
  };

  it("a redirect throwing: not shown, told", () => {
    reset();
    fail.redirect = Error("redirect failed");
    router.navigate("/admin");
    expectFailed("redirect failed", "/admin");
  });

  it("a redirect rejecting: not shown, told", async () => {
    reset();
    answer = Promise.reject(Error("offline"));
    router.navigate("/admin");
    await settle();
    expectFailed("offline", "/admin");
  });

  it("the rejection of a navigation left is dropped", async () => {
    reset();
    let reject;
    answer = new Promise((_, no) => (reject = no));
    router.navigate("/admin");
    router.navigate("/about");
    reject(Error("too late"));
    await settle();
    expect(container.textContent).toBe("about");
    expect(errors).toEqual([]);
  });

  it("an action, a component, a layout throwing: the page stays", () => {
    for (const [key, path] of [
      ["action", "/broken"],
      ["component", "/broken"],
      ["layout", "/framed"],
    ]) {
      reset();
      fail[key] = Error(`${key} failed`);
      router.navigate(path);
      expectFailed(`${key} failed`, path);
    }
  });

  it("keeps the blockers of the page that stays", () => {
    reset();
    let dirty = false;
    const unblock = router.block({ when: () => dirty, confirm: () => false });
    fail.action = Error("action failed");
    router.navigate("/broken");
    expect(errors).toHaveLength(1);
    // Still asked: the page stayed
    dirty = true;
    delete fail.action;
    router.navigate("/about");
    unblock();
    expect(container.textContent).toBe("home");
  });

  it("a path matching no route is an error", () => {
    reset();
    router.navigate("/nowhere");
    expectFailed("No route for /nowhere", "/nowhere");
  });

  it("refresh tries again", () => {
    reset();
    fail.action = Error("action failed");
    router.navigate("/broken");
    expect(errors).toHaveLength(1);
    delete fail.action;
    router.refresh();
    expect(container.textContent).toBe("broken");
  });

  it("no listener: thrown", () => {
    reset();
    stop();
    fail.action = Error("action failed");
    expect(() => router.navigate("/broken")).toThrow("action failed");
  });
});
