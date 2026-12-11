import { describe, it, expect, afterEach, vi } from "vitest";
import { userEvent } from "vitest/browser";

import themeSwitch from "../themeSwitch";
import {
  context,
  mount,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("themeSwitch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem("theme");
  });

  it("a checkbox named, switched with Space, the theme follows", async () => {
    localStorage.setItem("theme", "light");
    const { ThemeSwitch } = themeSwitch(context);
    const el = mount(ThemeSwitch());
    expect(el.type).toBe("checkbox");
    expect(el.getAttribute("role")).toBe("switch");
    expect(el.getAttribute("aria-label")).toBe("Dark theme");
    expect(el.required).toBe(false);
    expect(el.checked).toBe(false);
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    expectFocusVisible(el);
    await userEvent.keyboard(" ");
    expect(document.documentElement.dataset.theme).toBe("dark");
    await userEvent.keyboard(" ");
    expect(document.documentElement.dataset.theme).toBe("light");
    await expectAccessible(el);
  });

  // The theme of the system, when none is stored
  const prefers = (scheme) =>
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: query.includes(`: ${scheme})`),
    }));

  it.each([
    ["dark", "dark"],
    ["light", "light"],
    ["no-preference", "light"],
  ])("the system prefers %s: the theme is %s", (scheme, theme) => {
    prefers(scheme);
    const el = mount(themeSwitch(context).ThemeSwitch());
    expect(document.documentElement.dataset.theme).toBe(theme);
    expect(el.checked).toBe(theme == "dark");
  });

  it("no storage: the theme of the system", () => {
    prefers("dark");
    const denied = () => {
      throw new Error("denied");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(denied);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(denied);
    const el = mount(themeSwitch(context).ThemeSwitch());
    expect(document.documentElement.dataset.theme).toBe("dark");
    // Switched, without storage
    el.click();
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  itMeetsWcag(themeSwitch(context).ThemeSwitch);
});
