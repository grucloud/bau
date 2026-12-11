import { describe, it, expect } from "vitest";

import list from "../list";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("list", () => {
  const { li } = context.bau.tags;
  const { List } = list(context);

  it("a list of items, with its classes", async () => {
    const el = mount(List({ class: ["a", "b"] }, li("One"), li("Two")));
    expect(el.tagName).toBe("UL");
    expect(el.classList.contains("a") && el.classList.contains("b")).toBe(true);
    await expectAccessible(el);
  });

  itMeetsWcag((design) => List(design, li("One"), li("Two")));
});
