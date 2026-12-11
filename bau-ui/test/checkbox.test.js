import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import checkbox from "../checkbox";
import {
  context,
  mount,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("checkbox", () => {
  const { label } = context.bau.tags;
  const { Checkbox } = checkbox(context);

  it("is a checkbox", () => {
    const el = mount(Checkbox({ name: "agree", checked: true }));
    expect(el.type).toBe("checkbox");
    expect(el.checked).toBe(true);
  });

  it("is checked with Space, with a visible focus", async () => {
    const onchange = vi.fn();
    const el = mount(Checkbox({ "aria-label": "Agree", onchange }));
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    expectFocusVisible(el);
    await userEvent.keyboard(" ");
    expect(el.checked).toBe(true);
    expect(onchange).toHaveBeenCalledOnce();
  });

  it("is accessible with a label", async () => {
    await expectAccessible(mount(label(Checkbox({}), "Agree")));
  });

  itMeetsWcag((design) => label(Checkbox(design), "Checkbox"));

  it("without props: the defaults", () => {
    expect(mount(Checkbox()).isConnected).toBe(true);
  });
});
