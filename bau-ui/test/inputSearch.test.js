import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import inputSearch from "../inputSearch";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("inputSearch", () => {
  const { InputSearch } = inputSearch(context);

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

  it("the text starts after the icon, in every size", () => {
    for (const size of ["sm", "md", "lg"]) {
      const el = mount(InputSearch({ size, "aria-label": size }));
      const style = getComputedStyle(el);
      const iconEnd =
        parseFloat(style.backgroundPositionX) +
        parseFloat(style.backgroundSize);
      expect(parseFloat(style.paddingLeft), size).toBeGreaterThan(iconEnd);
    }
  });

  // The icon is an svg in a data url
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

  it("the icon: gray, light on the solid variant", async () => {
    const plain = mount(InputSearch({ "aria-label": "Search" }));
    const solid = mount(
      InputSearch({ "aria-label": "Search", variant: "solid" })
    );
    expect(await iconLoads(plain)).toBe(true);
    expect(await iconLoads(solid)).toBe(true);
    expect(getComputedStyle(solid).backgroundImage).not.toBe(
      getComputedStyle(plain).backgroundImage
    );
  });

  itMeetsWcag((design) => InputSearch({ ...design, "aria-label": "Search" }));
});
