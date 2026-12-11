import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import selectNative from "../selectNative";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("selectNative", () => {
  const { option, label } = context.bau.tags;
  const { SelectNative } = selectNative(context);

  // The arrow keys open the list of a closed select on macOS: a letter
  // selects the first option starting with it everywhere
  it("a native select, an option chosen with its first letter", async () => {
    const el = mount(
      label(
        "Car ",
        SelectNative(
          { name: "car" },
          option({ value: "audi" }, "Audi"),
          option({ value: "volvo" }, "Volvo")
        )
      )
    );
    const select = el.querySelector("select");
    await userEvent.tab();
    expect(document.activeElement).toBe(select);
    await userEvent.keyboard("v");
    expect(select.value).toBe("volvo");
    await expectAccessible(el);
  });

  itMeetsWcag((design) =>
    SelectNative(
      { ...design, "aria-label": "Car" },
      option("Volvo"),
      option("Saab")
    )
  );
});
