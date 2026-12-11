import { describe, it, expect } from "vitest";

import buttonGroup from "../buttonGroup";
import button from "../button";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("buttonGroup", () => {
  const { ButtonGroup } = buttonGroup(context);
  const { Button } = button(context);

  it("a group of buttons, named", async () => {
    const el = mount(
      ButtonGroup({ "aria-label": "Actions" }, Button("Copy"), Button("Paste"))
    );
    expect(el.getAttribute("role")).toBe("group");
    expect(el.querySelectorAll("button")).toHaveLength(2);
    await expectAccessible(el);
  });

  itMeetsWcag((design) =>
    ButtonGroup(
      { ...design, "aria-label": "Group" },
      Button(design, "One"),
      Button(design, "Two")
    )
  );
});
