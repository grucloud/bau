import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import alertStack from "../alertStack";
import alert from "../alert";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("alertStack", () => {
  const AlertStack = alertStack(context, { limit: 2 });
  const Alert = alert(context);
  const add = (text) =>
    document.dispatchEvent(
      new CustomEvent("alert.add", {
        detail: { Component: () => Alert({ color: "success" }, text) },
      })
    );

  it("adds alerts on alert.add, up to the limit, removed on a click", async () => {
    const el = mount(AlertStack());
    add("One");
    add("Two");
    add("Three");
    await nextFrame();
    const alerts = () =>
      [...el.querySelectorAll("[role=alert] .content")].map(
        (a) => a.textContent
      );
    expect(alerts()).toEqual(["Two", "Three"]);
    await userEvent.click(el.querySelector("[role=alert]"));
    await nextFrame();
    expect(alerts()).toHaveLength(1);
    await expectAccessible(el);
  });

  it("removed after a while, or on alert.remove; unmounted, it listens no more", async () => {
    const Stack = alertStack(context, { deleteAfterDuration: 50 });
    const el = mount(Stack());
    await nextFrame();
    add("Soon gone");
    await nextFrame();
    expect(el.textContent).toContain("Soon gone");
    await vi.waitFor(() => expect(el.textContent).not.toContain("Soon gone"));
    const id = "kept";
    document.dispatchEvent(
      new CustomEvent("alert.add", {
        detail: { id, Component: () => Alert("Kept") },
      })
    );
    await nextFrame();
    document.dispatchEvent(new CustomEvent("alert.remove", { detail: { id } }));
    await nextFrame();
    expect(el.textContent).not.toContain("Kept");
    el.remove();
    await nextFrame();
    add("Not shown");
    await nextFrame();
    expect(el.textContent).toBe("");
  });

  it("the default options", async () => {
    const el = mount(alertStack(context)());
    await nextFrame();
    add("Default");
    await nextFrame();
    expect(el.textContent).toContain("Default");
  });
});
