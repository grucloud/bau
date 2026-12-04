import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import tooltip from "../tooltip";
import button from "../button";
import { context, mount, expectAccessible } from "./helpers";

describe("tooltip", () => {
  const { span, div } = context.bau.tags;
  const Tooltip = tooltip(context);
  const Button = button(context);

  // Away from the mouse pointer, at the top left of the page: Chrome sends
  // mouse events to the element under it when the layout changes
  const Setup = () => {
    const wrapper = mount(
      div(
        { style: "margin: 200px" },
        Tooltip({ titleEl: span("Saves the file") }, Button("Save")),
        Button("Next")
      )
    );
    const el = wrapper.firstChild;
    const trigger = el.querySelector("button");
    const tip = el.querySelector("[role=tooltip]");
    const visible = () => el.querySelector(".container").classList.contains("visible");
    return { el, trigger, tip, visible };
  };

  it("describes its trigger", async () => {
    const { el, trigger, tip } = Setup();
    expect(tip.id).toBeTruthy();
    expect(trigger.getAttribute("aria-describedby")).toBe(tip.id);
    await expectAccessible(el);
  });

  it("shown on hover", async () => {
    const { trigger, visible } = Setup();
    await userEvent.hover(trigger);
    expect(visible()).toBe(true);
    await userEvent.unhover(trigger);
    expect(visible()).toBe(false);
  });

  it("shown on keyboard focus, hidden when the focus leaves", async () => {
    const { trigger, visible } = Setup();
    await userEvent.tab();
    expect(document.activeElement).toBe(trigger);
    expect(visible()).toBe(true);
    // To the next button, and back
    await userEvent.tab();
    expect(visible()).toBe(false);
    await userEvent.tab({ shift: true });
    expect(document.activeElement).toBe(trigger);
    expect(visible()).toBe(true);
  });

  it("hidden with Escape, the focus staying on the trigger", async () => {
    const { trigger, visible } = Setup();
    await userEvent.tab();
    expect(visible()).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("around a text: the text is focusable, and described", async () => {
    const el = mount(
      div(
        { style: "margin: 200px" },
        Tooltip({ titleEl: span("HyperText Markup Language") }, span("HTML"))
      )
    ).firstChild;
    expect(el.getAttribute("tabindex")).toBe("0");
    expect(el.getAttribute("aria-describedby")).toBe(el.querySelector("[role=tooltip]").id);
    await userEvent.tab();
    expect(document.activeElement).toBe(el);
    expect(el.querySelector(".container").classList.contains("visible")).toBe(true);
  });
});
