import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import input from "../input";
import {
  context,
  mount,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("input", () => {
  const { label } = context.bau.tags;
  const { Input } = input(context);

  it("is a text input, with its props", () => {
    const el = mount(Input({ name: "city", placeholder: "City" }));
    expect(el.type).toBe("text");
    expect(el.name).toBe("city");
    expect(el.classList.contains("md")).toBe(true);
  });

  it("the size prop sets the size class, not the size attribute", () => {
    const el = mount(Input({ size: "lg", "aria-label": "City" }));
    expect(el.classList.contains("lg")).toBe(true);
    expect(el.hasAttribute("size")).toBe(false);
  });

  it("is typed into, with a visible focus", async () => {
    const el = mount(Input({ "aria-label": "City" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    expectFocusVisible(el);
    await userEvent.keyboard("Paris");
    expect(el.value).toBe("Paris");
  });

  it("draws its focus ring inside its box, not clipped by a parent", async () => {
    const { div, textarea, button } = context.bau.tags;
    const el = mount(
      div(
        { style: "overflow: hidden" },
        Input({ "aria-label": "City" }),
        textarea({ "aria-label": "Notes" }),
        button("Save")
      )
    );
    const [field, area, saveButton] = el.children;
    for (const focused of [field, area]) {
      await userEvent.tab();
      expect(document.activeElement).toBe(focused);
      expect(getComputedStyle(focused).outlineOffset).toBe("-1px");
    }
    await userEvent.tab();
    expect(document.activeElement).toBe(saveButton);
    expect(getComputedStyle(saveButton).outlineOffset).toBe("2px");
  });

  it("is accessible with a label", async () => {
    await expectAccessible(mount(label("City ", Input({ name: "city" }))));
    for (const variant of ["plain", "outline", "solid"])
      await expectAccessible(mount(Input({ variant, "aria-label": variant })));
  });

  itMeetsWcag((design) => Input({ ...design, "aria-label": "Name" }));
});
