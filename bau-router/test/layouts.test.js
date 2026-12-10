import { describe, it, expect, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, section, aside, h1 } = bau.tags;
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

// A layout: the element in its outlet, after its name
const created = [];
const layout = (name) => ({ outlet }) => {
  created.push(name);
  return section({ class: name }, aside(name), () => outlet.val);
};
const page = (title) => ({ title: () => title, component: () => h1(title) });

// The app layout around the pages but the landing; the settings layout
// around the settings pages
history.replaceState({}, "", "/");
const container = div();
const context = { bau, window };
let routerOfRoutes, pathOfRoutes;
const router = BauRouter({
  context,
  container,
  // The router, and its location, are in the context when the routes are
  // created
  routes: () => {
    routerOfRoutes = context.router;
    pathOfRoutes = context.router.location.val.pathname;
    return [
      { path: "", action: () => page("Landing") },
      {
        // No path, no action: a layout around its children
        path: "",
        layout: layout("app"),
        children: [
          { path: "about", action: () => page("About") },
          {
            path: "settings",
            layout: layout("settings"),
            action: () => page("Settings"),
            children: [
              { path: "general", action: () => page("General") },
              { path: "(?<tab>[a-z]+)", action: ({ match }) => page(`Tab ${match.groups.tab}`) },
            ],
          },
        ],
      },
      // Not found: any other path, in its own layout
      { path: ".*", layout: layout("missing"), action: () => page("Not found") },
    ];
  },
});

// The text of the container: the layouts and the page, from the top
const shown = () =>
  [...container.querySelectorAll("aside, h1")].map((el) => el.textContent).join(" > ");

describe("layouts", () => {
  afterAll(() => history.replaceState({}, "", "/"));

  it("sets itself in the context", () => {
    expect(context.router).toBe(router);
    expect(routerOfRoutes).toBe(router);
    expect(pathOfRoutes).toBe("/");
  });

  it("shows a page without layout", () => {
    expect(shown()).toBe("Landing");
    expect(created).toEqual([]);
  });

  it("shows a page in the layouts of its routes, keeps them while they stay", async () => {
    router.navigate("/settings/general");
    expect(shown()).toBe("app > settings > General");
    expect(created).toEqual(["settings", "app"]);
    expect(document.title).toBe("General");
    const app = container.querySelector(".app");
    const settings = container.querySelector(".settings");

    // Another settings page: both layouts kept, their state with them
    router.navigate("/settings/beta");
    await nextFrame();
    expect(shown()).toBe("app > settings > Tab beta");
    expect(container.querySelector(".app")).toBe(app);
    expect(container.querySelector(".settings")).toBe(settings);
    // The layout route itself is a page
    router.navigate("/settings");
    await nextFrame();
    expect(shown()).toBe("app > settings > Settings");
    expect(created).toEqual(["settings", "app"]);

    // Out of the settings: the app layout only
    router.navigate("/about");
    await nextFrame();
    expect(shown()).toBe("app > About");
    expect(container.querySelector(".app")).toBe(app);
    // Back in: a new settings layout
    router.navigate("/settings/general");
    await nextFrame();
    expect(created).toEqual(["settings", "app", "settings"]);
    expect(container.querySelector(".settings")).not.toBe(settings);
  });

  it("replaces the layouts of another branch", () => {
    router.navigate("/");
    expect(shown()).toBe("Landing");
    router.navigate("/nowhere");
    expect(shown()).toBe("missing > Not found");
    expect(document.title).toBe("Not found");
  });
});
