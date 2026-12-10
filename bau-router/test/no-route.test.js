import { describe, it, expect } from "vitest";

import Bau from "@grucloud/bau";
import BauRouter from "../bau-router";

const bau = Bau();
const { div, h1 } = bau.tags;
const page = (title) => ({ title: () => title, component: () => h1(title) });

history.replaceState({}, "", "/");

describe("no route", () => {
  it("throws for a path matching no route", () => {
    const router = BauRouter({
      context: { bau, window },
      container: div(),
      routes: () => [{ path: "", action: () => page("home") }],
    });
    expect(router.resolve({ pathname: "/" }).title()).toBe("home");
    expect(() => router.resolve({ pathname: "/nowhere" })).toThrow("No route for /nowhere");
  });

  it("a link to no route, hovered: nothing to preload", () => {
    const anchor = document.createElement("a");
    anchor.setAttribute("href", "/nowhere");
    document.body.append(anchor);
    const errors = [];
    window.addEventListener("error", (event) => errors.push(event.error));
    anchor.dispatchEvent(new Event("pointerover", { bubbles: true }));
    anchor.remove();
    expect(errors).toEqual([]);
  });
});
