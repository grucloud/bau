import { describe, it, expect } from "vitest";

import divider from "../divider";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("divider", () => {
  const { Divider } = divider(context);

  it("a separator", async () => {
    const el = mount(Divider());
    expect(el.getAttribute("role")).toBe("separator");
    await expectAccessible(el);
  });

  it("with a text: the text is read", async () => {
    const el = mount(Divider("OR"));
    expect(el.hasAttribute("role")).toBe(false);
    expect(el.textContent).toBe("OR");
    await expectAccessible(el);
  });

  itMeetsWcag((design) => Divider(design, "Or"));
});
