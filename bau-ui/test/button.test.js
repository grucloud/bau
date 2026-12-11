import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import button from "../button";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("button", () => {
  const { Button } = button(context);

  it("is a button of type button, with its children", () => {
    const el = mount(Button("Save"));
    expect(el.tagName).toBe("BUTTON");
    expect(el.type).toBe("button");
    expect(el.textContent).toBe("Save");
  });

  it("is a link with href", () => {
    const el = mount(Button({ href: "/about" }, "About"));
    expect(el.tagName).toBe("A");
    expect(el.getAttribute("href")).toBe("/about");
    expect(el.hasAttribute("type")).toBe(false);
  });

  it("is reached with Tab and pressed with Enter and Space", async () => {
    const onclick = vi.fn();
    const el = mount(Button({ onclick }, "Save"));
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onclick).toHaveBeenCalledTimes(2);
  });

  it("disabled: not focusable, not clickable", async () => {
    const onclick = vi.fn();
    const el = mount(Button({ onclick, disabled: true }, "Save"));
    await userEvent.tab();
    expect(document.activeElement).not.toBe(el);
    el.click();
    expect(onclick).not.toHaveBeenCalled();
  });

  it("the options, overridden by the props", () => {
    const { Button: Solid } = button(context, {
      variant: "solid",
      color: "primary",
      size: "lg",
    });
    const el = mount(Solid({ color: "danger" }, "Delete"));
    expect([...el.classList].slice(0, 4)).toEqual([
      "button",
      "solid",
      "lg",
      "danger",
    ]);
  });

  it("is accessible, with a text or an aria-label", async () => {
    await expectAccessible(mount(Button("Save")));
    await expectAccessible(mount(Button({ "aria-label": "Close" }, "×")));
    for (const variant of ["plain", "outline", "solid"])
      for (const color of [
        "neutral",
        "primary",
        "success",
        "danger",
        "warning",
      ])
        await expectAccessible(
          mount(Button({ variant, color }, `${variant} ${color}`))
        );
  });

  itMeetsWcag((design) => Button(design, "Button"));
});
