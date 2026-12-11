import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import popover from "../popover";
import button from "../button";
import { context, mount, expectAccessible } from "./helpers";

describe("popover", () => {
  const { div, p, a } = context.bau.tags;
  const { Button } = button(context);

  // A popover, its trigger toggling it, and its control
  const Setup = (onClose) => {
    const { Popover, open, close } = popover(context);
    const triggerEl = Button(
      { onclick: () => (popoverEl.open ? close() : open()) },
      "Details"
    );
    const popoverEl = Popover({
      id: "details",
      "aria-label": "Details",
      triggerEl,
      onClose,
      contentEl: div(p("More"), a({ href: "#more" }, "Read more")),
    });
    return {
      el: mount(div(triggerEl, popoverEl)),
      triggerEl,
      popoverEl,
      open,
      close,
    };
  };

  it("a dialog named, with its props, opened under its trigger", async () => {
    const { popoverEl, triggerEl } = Setup();
    expect(popoverEl.id).toBe("details");
    expect(popoverEl.hasAttribute("role")).toBe(false);
    triggerEl.click();
    expect(popoverEl.open).toBe(true);
    await expectAccessible(popoverEl);
  });

  it("Escape closes it, onClose is called, the focus goes back", async () => {
    const onClose = vi.fn();
    const { popoverEl, triggerEl } = Setup(onClose);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(popoverEl.open).toBe(true);
    expect(popoverEl.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(popoverEl.open).toBe(false);
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledOnce());
    expect(document.activeElement).toBe(triggerEl);
  });

  it("a click outside closes it, onClose is called once", async () => {
    const onClose = vi.fn();
    const { popoverEl, triggerEl } = Setup(onClose);
    triggerEl.click();
    popoverEl.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(popoverEl.open).toBe(false);
    // The close event comes in a task
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledOnce());
  });

  it("close() closes it; rendered again, open() acts on the last one", async () => {
    const first = Setup();
    first.open();
    expect(first.popoverEl.open).toBe(true);
    first.close();
    expect(first.popoverEl.open).toBe(false);
    const { Popover, open, close } = popover(context);
    const triggerEl = mount(Button("Trigger"));
    const one = mount(
      Popover({ "aria-label": "One", triggerEl, contentEl: p("One") })
    );
    const two = mount(
      Popover({ "aria-label": "Two", triggerEl, contentEl: p("Two") })
    );
    open();
    expect(one.open).toBe(false);
    expect(two.open).toBe(true);
    close();
    expect(two.open).toBe(false);
  });

  it("a trigger at the bottom right: the dialog above it, on its left", async () => {
    const { triggerEl, popoverEl, close } = Setup();
    triggerEl.style.cssText = "position: fixed; right: 10px; bottom: 10px";
    triggerEl.click();
    const anchor = triggerEl.getBoundingClientRect();
    const dialog = popoverEl.getBoundingClientRect();
    expect(Math.round(dialog.right)).toBe(Math.round(anchor.right));
    expect(Math.round(dialog.bottom)).toBeLessThanOrEqual(
      Math.round(anchor.top)
    );
    close();
  });

  it("a trigger near the top, at the bottom half: the dialog no taller than the space above", async () => {
    const { triggerEl, popoverEl, close } = Setup();
    const tall = context.bau.tags.div({ style: "height: 2000px" }, "Tall");
    popoverEl.querySelector("p").append(tall);
    triggerEl.style.cssText = `position: fixed; left: 10px; top: ${
      Math.round(window.innerHeight / 2) + 10
    }px`;
    triggerEl.click();
    const anchor = triggerEl.getBoundingClientRect();
    expect(parseFloat(popoverEl.style.height)).toBe(anchor.top);
    close();
  });
});
