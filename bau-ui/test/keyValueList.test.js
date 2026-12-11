import { describe, it, expect } from "vitest";

import keyValueList from "../keyValueList";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("keyValueList", () => {
  const { li, label, span } = context.bau.tags;
  const { KeyValueList } = keyValueList(context);

  it("a list of keys and values", async () => {
    const el = mount(
      KeyValueList(li(label("Name"), span("Ada")), li(label("Age"), span("36")))
    );
    expect(el.tagName).toBe("UL");
    expect(el.querySelectorAll("li")).toHaveLength(2);
    await expectAccessible(el);
  });

  itMeetsWcag((design) => KeyValueList(design, li(span("Key"), span("Value"))));
});
