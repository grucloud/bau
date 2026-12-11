import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import chip from "../chip";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("chip", () => {
  const { Chip } = chip(context);

  it("a label, not focusable", async () => {
    const el = mount(Chip("JavaScript"));
    expect(el.hasAttribute("role")).toBe(false);
    expect(el.tabIndex).toBe(-1);
    await expectAccessible(el);
  });

  it("clickable: a button for the keyboard, pressed with Enter and Space", async () => {
    const onclick = vi.fn();
    const el = mount(Chip({ onclick }, "JavaScript"));
    expect(el.getAttribute("role")).toBe("button");
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onclick).toHaveBeenCalledTimes(2);
    await expectAccessible(el);
  });

  itMeetsWcag((design) => Chip({ ...design, onclick: () => {} }, "Chip"));
});
