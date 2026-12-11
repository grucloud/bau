import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import radioButton from "../radioButton";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("radioButton", () => {
  const { label, div } = context.bau.tags;
  const { RadioButton } = radioButton(context);

  it("the arrow keys move the choice between the radios of a name", async () => {
    const el = mount(
      div(
        label(RadioButton({ name: "size", value: "s", checked: true }), "S"),
        label(RadioButton({ name: "size", value: "m" }), "M")
      )
    );
    const [s, m] = el.querySelectorAll("input");
    expect(s.type).toBe("radio");
    await userEvent.tab();
    expect(document.activeElement).toBe(s);
    await userEvent.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(m);
    expect(m.checked).toBe(true);
    await expectAccessible(el);
  });

  itMeetsWcag((design) =>
    label(RadioButton({ ...design, name: "r" }), "Radio")
  );

  it("without props: the defaults", () => {
    expect(mount(RadioButton()).isConnected).toBe(true);
  });
});
