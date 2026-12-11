import { describe, it, expect } from "vitest";

import paper from "../paper";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("paper", () => {
  const { Paper } = paper(context);

  it("a surface with its children and props", async () => {
    const el = mount(Paper({ id: "card", size: "lg" }, "Content"));
    expect(el.id).toBe("card");
    expect(el.classList.contains("lg")).toBe(true);
    expect(el.textContent).toBe("Content");
    await expectAccessible(el);
  });

  it("the size of the options, else md", () => {
    const { Paper } = paper(context, { size: "lg" });
    expect(mount(Paper("Large")).classList.contains("lg")).toBe(true);
    expect(mount(paper(context).Paper("Medium")).classList.contains("md")).toBe(
      true
    );
  });

  itMeetsWcag((design) => Paper(design, "Paper"));
});
