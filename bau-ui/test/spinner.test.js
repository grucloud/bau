import { describe, it, expect } from "vitest";

import spinner from "../spinner";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("spinner", () => {
  const { Spinner } = spinner(context);

  it("a progress indicator, named Loading", async () => {
    const el = mount(Spinner());
    expect(el.getAttribute("role")).toBe("progressbar");
    expect(el.getAttribute("aria-label")).toBe("Loading");
    await expectAccessible(el);
  });

  it("another name", () => {
    expect(
      mount(Spinner({ "aria-label": "Saving" })).getAttribute("aria-label")
    ).toBe("Saving");
  });

  it("hidden: not visible, not read", () => {
    const el = mount(Spinner({ visibility: false }));
    expect(getComputedStyle(el).visibility).toBe("hidden");
  });

  it("with a class: its own classes kept", () => {
    const { Spinner } = spinner(context);
    const el = mount(Spinner({ class: "custom" }));
    expect(el.classList.contains("custom")).toBe(true);
    expect(el.classList.contains("spinner")).toBe(true);
    expect(el.classList.contains("visibility")).toBe(true);
  });

  itMeetsWcag((design) => Spinner(design));
});
