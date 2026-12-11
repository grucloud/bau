import { describe, it, expect } from "vitest";

import skeleton from "../skeleton";
import { context, mount, expectAccessible } from "./helpers";

describe("skeleton", () => {
  const { Skeleton } = skeleton(context);

  it("a placeholder, empty", async () => {
    const el = mount(Skeleton({ class: "line" }));
    expect(el.classList.contains("skeleton")).toBe(true);
    expect(el.textContent).toBe("");
    await expectAccessible(el);
  });
});
