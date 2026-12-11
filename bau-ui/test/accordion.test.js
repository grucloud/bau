import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import accordion from "../accordion";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("accordion", () => {
  const { div } = context.bau.tags;
  const { Accordion } = accordion(context);
  const data = ["One", "Two", "Three"].map((name) => ({
    name,
    Header: () => name,
    Content: () => div(`Content of ${name}`),
  }));
  const expanded = (el) =>
    [...el.querySelectorAll("h3 > button")].map((b) =>
      b.getAttribute("aria-expanded")
    );

  it("a heading with a button per section, controlling its panel", () => {
    const el = mount(Accordion({ data }));
    const buttons = el.querySelectorAll("h3 > button");
    expect(buttons).toHaveLength(3);
    for (const button of buttons) {
      const panel = document.getElementById(
        button.getAttribute("aria-controls")
      );
      expect(panel.textContent).toContain("Content of");
    }
    expect(expanded(el)).toEqual(["false", "false", "false"]);
  });

  it("Enter opens a section, another one closes it", async () => {
    const el = mount(Accordion({ data }));
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(expanded(el)).toEqual(["true", "false", "false"]);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(expanded(el)).toEqual(["false", "true", "false"]);
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(expanded(el)).toEqual(["false", "false", "false"]);
    await expectAccessible(el);
  });

  it("Tab goes from header to header over the closed panels", async () => {
    const el = mount(
      Accordion({
        data: data.map((d) => ({
          ...d,
          Content: () => div(context.bau.tags.a({ href: "#x" }, "link")),
        })),
      })
    );
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Two");
  });

  it("no data: an empty list", () => {
    const el = mount(Accordion());
    expect(el.querySelectorAll("li")).toHaveLength(0);
  });

  itMeetsWcag((design) =>
    Accordion({
      ...design,
      data: [
        { name: "a", Header: () => "Header", Content: () => div("Content") },
      ],
    })
  );
});
