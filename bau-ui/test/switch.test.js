import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import switchComponent from "../switch";
import {
  context,
  mount,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("switch", () => {
  const { label } = context.bau.tags;
  const { Switch } = switchComponent(context);

  it("is a checkbox with the switch role: read as on or off", () => {
    const el = mount(Switch({ "aria-label": "Wifi" }));
    expect(el.type).toBe("checkbox");
    expect(el.getAttribute("role")).toBe("switch");
  });

  it("is switched with Space, with a visible focus", async () => {
    const el = mount(Switch({ "aria-label": "Wifi" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    expectFocusVisible(el);
    await userEvent.keyboard(" ");
    expect(el.checked).toBe(true);
  });

  it("is accessible with a label", async () => {
    await expectAccessible(mount(label(Switch({}), "Wifi")));
  });

  itMeetsWcag((design) => label(Switch(design), "Switch"));
});
