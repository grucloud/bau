import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import inputSearch from "../inputSearch";
import { context, mount, expectAccessible } from "./helpers";

describe("inputSearch", () => {
  const InputSearch = inputSearch(context);

  it("a search input, emptied with Escape", async () => {
    const el = mount(InputSearch({ "aria-label": "Search" }));
    expect(el.type).toBe("search");
    await userEvent.tab();
    await userEvent.keyboard("bau");
    expect(el.value).toBe("bau");
    await userEvent.keyboard("{Escape}");
    expect(el.value).toBe("");
    await expectAccessible(el);
  });

  it("solid: the icon in the inverse color", () => {
    const el = mount(InputSearch({ "aria-label": "Search", variant: "solid" }));
    expect(el.classList.contains("solid")).toBe(true);
  });

  // The icon is an svg in a data url, with the color of the theme
  const iconLoads = (el) =>
    new Promise((resolve) => {
      // url("..."), its quotes escaped
      const url = getComputedStyle(el)
        .backgroundImage.slice(5, -2)
        .replace(/\\(.)/g, "$1");
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = url;
    });

  it("the icon with a theme color in hex", async () => {
    const root = document.documentElement.style;
    root.setProperty("--color-content-secondary", "#5a5a5a");
    try {
      const el = mount(InputSearch({ "aria-label": "Search" }));
      expect(await iconLoads(el)).toBe(true);
    } finally {
      root.removeProperty("--color-content-secondary");
    }
  });
});
