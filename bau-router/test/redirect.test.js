import { describe, it, expect, beforeEach, afterAll } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const page = (title) => ({ title: () => title, component: () => document.createTextNode(title) });
const layout = ({ outlet }) => {
  const section = document.createElement("section");
  section.append(outlet.val);
  return section;
};

// Logged in or not; the check of the server, a promise of the answer
let loggedIn = true;
let answer;

history.replaceState({}, "", "/");
const container = document.createElement("main");
const router = BauRouter({
  context: { bau: Bau(), window },
  container,
  routes: () => [
    { path: "", action: () => page("home") },
    { path: "login", action: () => page("login") },
    // Moved: the new path from the match and the query
    {
      path: "old/(?<id>\\d+)",
      redirect: ({ match, search }) => `/settings/${match.groups.id}?from=${search.from}`,
    },
    {
      // Logged in only: for this route and all its children
      path: "settings",
      layout,
      redirect: () => !loggedIn && "/login",
      children: [
        // The settings: their first page
        { path: "", redirect: "/settings/general" },
        { path: "general", action: () => page("general") },
        { path: "(?<id>\\d+)", action: ({ match }) => page(`setting ${match.groups.id}`) },
      ],
    },
    // Checked by the server
    { path: "admin", redirect: () => answer, action: () => page("admin") },
    // Not found: any other path
    { path: ".*", action: () => page("not found") },
  ],
});
const nextTick = () => new Promise((resolve) => setTimeout(resolve));

describe("redirect", () => {
  beforeEach(() => {
    loggedIn = true;
    router.navigate("/");
  });
  afterAll(() => history.replaceState({}, "", "/"));

  it("goes to the first page of a route, replacing the entry of the history", () => {
    const length = history.length;
    router.navigate("/settings");
    expect(window.location.pathname).toBe("/settings/general");
    expect(container.textContent).toBe("general");
    expect(history.length).toBe(length + 1);
  });

  it("goes to the new path of a moved page", () => {
    router.navigate("/old/7?from=mail");
    expect(router.location.val.pathname).toBe("/settings/7");
    expect(router.location.val.search).toEqual({ from: "mail" });
    expect(container.textContent).toBe("setting 7");
  });

  it("guards a route and its children", () => {
    loggedIn = false;
    router.navigate("/settings/general");
    expect(window.location.pathname).toBe("/login");
    expect(container.textContent).toBe("login");
  });

  it("waits for an answer, the page staying meanwhile", async () => {
    let allow;
    answer = new Promise((resolve) => (allow = resolve));
    router.navigate("/admin");
    expect(container.textContent).toBe("home");
    allow();
    await nextTick();
    expect(container.textContent).toBe("admin");

    // Not allowed: elsewhere
    router.navigate("/");
    answer = Promise.resolve("/login");
    router.navigate("/admin");
    await nextTick();
    expect(window.location.pathname).toBe("/login");
  });

  it("drops an answer coming after another navigation", async () => {
    let allow;
    answer = new Promise((resolve) => (allow = resolve));
    router.navigate("/admin");
    router.navigate("/settings/general");
    allow("/login");
    await nextTick();
    expect(window.location.pathname).toBe("/settings/general");
    expect(container.textContent).toBe("general");
  });
});
