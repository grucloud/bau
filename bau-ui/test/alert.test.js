import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import alert from "../alert";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("alert", () => {
  const { Alert } = alert(context);

  it("an alert, read by the screen readers when it appears", () => {
    const el = mount(Alert({ color: "danger" }, "Disk full"));
    expect(el.getAttribute("role")).toBe("alert");
    expect(el.querySelector(".content").textContent).toBe("Disk full");
    // The icon is decoration: only the message is read
    expect(el.querySelector(".icon").getAttribute("aria-hidden")).toBe("true");
  });

  it("onRemove: a Close button, reached with Tab, pressed with Enter", async () => {
    const onRemove = vi.fn();
    const el = mount(Alert({ onRemove }, "Saved"));
    const close = el.querySelector("button");
    expect(close.getAttribute("aria-label")).toBe("Close");
    await userEvent.tab();
    expect(document.activeElement).toBe(close);
    await userEvent.keyboard("{Enter}");
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("is accessible, in every color and variant", async () => {
    for (const variant of ["plain", "outline", "solid"])
      for (const color of [
        "neutral",
        "primary",
        "success",
        "danger",
        "warning",
      ])
        await expectAccessible(
          mount(
            Alert({ variant, color, onRemove: () => {} }, `${variant} ${color}`)
          )
        );
  });

  itMeetsWcag((design) => Alert({ ...design, onRemove: () => {} }, "Alert"));
});
