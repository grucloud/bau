import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import toggle from "../toggle";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("toggle", () => {
  const { span } = context.bau.tags;
  const { Toggle } = toggle(context);

  it("a toggle button, not pressed at first", () => {
    const el = mount(Toggle("Bold"));
    expect(el.tagName).toBe("BUTTON");
    expect(el.getAttribute("aria-pressed")).toBe("false");
  });

  it("Enter and Space press and release it", async () => {
    const onclick = vi.fn();
    const el = mount(Toggle({ onclick }, "Bold"));
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(el.getAttribute("aria-pressed")).toBe("true");
    await userEvent.keyboard(" ");
    expect(el.getAttribute("aria-pressed")).toBe("false");
    expect(onclick).toHaveBeenCalledTimes(2);
  });

  it("a click on its icon presses the button, not the icon", async () => {
    const el = mount(Toggle(span("B")));
    el.querySelector("span").click();
    expect(el.getAttribute("aria-pressed")).toBe("true");
    expect(el.querySelector("span").hasAttribute("aria-pressed")).toBe(false);
  });

  it("selected: aria-pressed follows it", () => {
    expect(
      mount(Toggle({ selected: true }, "B")).getAttribute("aria-pressed")
    ).toBe("true");
    expect(
      mount(Toggle({ selected: false }, "I")).getAttribute("aria-pressed")
    ).toBe("false");
  });

  it("is accessible", async () => {
    await expectAccessible(mount(Toggle("Bold")));
    await expectAccessible(mount(Toggle({ selected: true }, "Bold")));
  });

  itMeetsWcag((design) => Toggle(design, "Bold"));
});
