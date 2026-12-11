import { describe, it, expect } from "vitest";

import badge from "../badge";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("badge", () => {
  const { Badge } = badge(context);

  it("shows its content next to its children", async () => {
    const el = mount(Badge({ content: 4 }, "Inbox"));
    expect(el.textContent).toBe("4Inbox");
    await expectAccessible(el);
  });

  itMeetsWcag((design) => Badge({ ...design, content: 4 }, "Inbox"));
});
