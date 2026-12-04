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
});
