import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import radioButtonGroup from "../radioButtonGroup";
import { context, mount, expectAccessible, itMeetsWcag } from "./helpers";

describe("radioButtonGroup", () => {
  const { RadioButtonGroup } = radioButtonGroup(context);
  const radios = [
    { value: "one", Label: () => "One" },
    { value: "two", Label: () => "Two" },
  ];

  it("a radio group, named, with the value checked", () => {
    const el = mount(
      RadioButtonGroup({
        name: "choice",
        value: "two",
        radios,
        "aria-label": "Choice",
      })
    );
    expect(el.getAttribute("role")).toBe("radiogroup");
    expect(el.getAttribute("aria-label")).toBe("Choice");
    const [one, two] = el.querySelectorAll("input");
    expect([one.checked, two.checked]).toEqual([false, true]);
    expect(one.hasAttribute("aria-label")).toBe(false);
  });

  it("two groups with the same values: the ids do not collide", () => {
    mount(RadioButtonGroup({ name: "a", radios, "aria-label": "A" }));
    mount(RadioButtonGroup({ name: "b", radios, "aria-label": "B" }));
    const ids = [...document.querySelectorAll("input")]
      .map(({ id }) => id)
      .filter(Boolean);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("the arrow keys move the choice, oninput called", async () => {
    const oninput = vi.fn();
    const el = mount(
      RadioButtonGroup({
        name: "c",
        value: "one",
        radios,
        oninput,
        "aria-label": "C",
      })
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(el.querySelectorAll("input")[1].checked).toBe(true);
    expect(oninput).toHaveBeenCalledOnce();
    await expectAccessible(el);
  });

  it("without a name: no ids; without radios: an empty group", () => {
    const el = mount(RadioButtonGroup({ radios, "aria-label": "D" }));
    expect([...el.querySelectorAll("input")].map((radio) => radio.id)).toEqual(
      radios.map(() => "")
    );
    const empty = mount(RadioButtonGroup({ "aria-label": "E" }));
    expect(empty.querySelectorAll("input")).toHaveLength(0);
  });

  itMeetsWcag((design) =>
    RadioButtonGroup({
      ...design,
      // A group of radios per design
      name: Object.values(design).join("-"),
      "aria-label": "Group",
      radios: [
        { value: "one", Label: () => "One" },
        { value: "two", Label: () => "Two" },
      ],
    })
  );

  it("without props: the defaults", () => {
    expect(mount(RadioButtonGroup()).isConnected).toBe(true);
  });
});
