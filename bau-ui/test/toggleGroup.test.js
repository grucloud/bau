import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import toggleGroup from "../toggleGroup";
import toggle from "../toggle";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("toggleGroup", () => {
  const { bau } = context;
  const { span } = bau.tags;
  const { Toggle } = toggle(context);
  const { ToggleGroup } = toggleGroup(context);
  const values = ["left", "center", "right"];

  // selected is a function: the toggles stay, their aria-pressed follows the
  // state. Rendering the toggles again would lose the focus.
  const Group = ({ exclusive }) => {
    const selected = bau.state([]);
    const el = ToggleGroup(
      {
        exclusive,
        "aria-label": "Alignment",
        onChange: ({ values }) => (selected.val = values),
      },
      values.map((value) =>
        Toggle(
          { value, selected: () => selected.val.includes(value) },
          span(value)
        )
      )
    );
    return { el, selected };
  };

  it("a group of toggles", () => {
    const { el } = Group({});
    mount(el);
    expect(el.getAttribute("role")).toBe("group");
    expect(el.getAttribute("aria-label")).toBe("Alignment");
  });

  it("inclusive: each toggle pressed with the keyboard", async () => {
    const { el, selected } = Group({});
    mount(el);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(selected.val).toEqual(["left", "center"]);
    // The focus stayed on the toggle pressed
    expect(document.activeElement.value).toBe("center");
  });

  it("exclusive: one toggle pressed, aria-pressed in sync", async () => {
    const { el, selected } = Group({ exclusive: true });
    mount(el);
    el.querySelectorAll("button")[0].click();
    await new Promise(requestAnimationFrame);
    el.querySelectorAll("button")[2].querySelector("span").click();
    await new Promise(requestAnimationFrame);
    expect(selected.val).toEqual(["right"]);
    const pressed = [...el.querySelectorAll("button")].map((b) =>
      b.getAttribute("aria-pressed")
    );
    expect(pressed).toEqual(["false", "false", "true"]);
    await expectAccessible(el);
  });

  it("inclusive: pressed again, a toggle is released", async () => {
    const { el, selected } = Group({ exclusive: false });
    mount(el);
    const [left] = el.querySelectorAll("button");
    await userEvent.click(left);
    expect(selected.val).toEqual(["left"]);
    await userEvent.click(left);
    expect(selected.val).toEqual([]);
  });

  it("a click between the toggles does nothing; no onChange needed", async () => {
    const el = mount(
      ToggleGroup(
        { "aria-label": "Alignment", style: "padding: 1rem" },
        values.map((value) => Toggle({ value }, span(value)))
      )
    );
    el.click();
    await userEvent.click(el.querySelector("button"));
    expect(el.querySelector("button").getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  itMeetsWcag((design) =>
    ToggleGroup(
      { ...design, "aria-label": "Align" },
      Toggle({ ...design, value: "left" }, "Left"),
      Toggle({ ...design, value: "right" }, "Right")
    )
  );
});
