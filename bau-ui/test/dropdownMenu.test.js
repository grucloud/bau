import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import dropdownMenu from "../dropdownMenu";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  itMeetsWcag,
} from "./helpers";

describe("dropdownMenu", () => {
  const { div, span, button } = context.bau.tags;
  const { DropdownMenu } = dropdownMenu(context);
  const items = [{ label: "List" }, { label: "Plan" }, { label: "Apply" }];

  const Setup = () => {
    const onAction = vi.fn();
    const ListItem = (item) =>
      div({ onclick: () => onAction(item.label) }, span(item.label));
    const el = mount(
      div(DropdownMenu({ items, ListItem, label: "Action" }), button("Next"))
    );
    const trigger = el.querySelector("button");
    const menu = el.querySelector("[role=menu]");
    const dialog = el.querySelector("dialog");
    const active = () =>
      document.getElementById(menu.getAttribute("aria-activedescendant"));
    return { el, trigger, menu, dialog, active, onAction };
  };

  it("a menu button: a button that opens a menu of items", async () => {
    const { el, trigger, menu } = Setup();
    expect(trigger.textContent).toBe("Action");
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    expect(trigger.getAttribute("aria-controls")).toBe(menu.id);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(menu.querySelectorAll("[role=menuitem]")).toHaveLength(3);
    await expectAccessible(el);
  });

  it("Enter opens it on the first item, the arrows move, Enter runs the item", async () => {
    const { el, trigger, menu, dialog, active, onAction } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(dialog.open).toBe(true);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(document.activeElement).toBe(menu);
    expect(active().textContent).toBe("List");
    await expectAccessible(el);
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("Plan");
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Apply");
    await userEvent.keyboard("{Home}");
    await nextFrame();
    expect(active().textContent).toBe("List");
    await userEvent.keyboard("{End}{Enter}");
    await nextFrame();
    expect(onAction).toHaveBeenCalledWith("Apply");
    expect(dialog.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("Escape closes it, nothing run", async () => {
    const { trigger, dialog, onAction } = Setup();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() =>
      expect(trigger.getAttribute("aria-expanded")).toBe("false")
    );
    expect(dialog.open).toBe(false);
    expect(onAction).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(trigger);
  });

  it("a click on an item runs it and closes the menu", async () => {
    const { trigger, menu, dialog, onAction } = Setup();
    trigger.click();
    await nextFrame();
    menu.querySelectorAll("[role=menuitem] span")[1].click();
    expect(onAction).toHaveBeenCalledWith("Plan");
    expect(dialog.open).toBe(false);
  });

  it("closed, Tab goes on to the next control", async () => {
    Setup();
    await userEvent.tab();
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Next");
  });

  it("closed, the arrow keys open it; open, they wrap, Home and End", async () => {
    const { trigger, dialog, active } = Setup();
    trigger.focus();
    await userEvent.keyboard("a");
    await nextFrame();
    expect(dialog.open).toBe(false);
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(dialog.open).toBe(true);
    await userEvent.keyboard("{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Apply");
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    expect(active().textContent).toBe("List");
    await userEvent.keyboard("{End}{ArrowUp}");
    await nextFrame();
    expect(active().textContent).toBe("Plan");
    await userEvent.keyboard("{Home}");
    await nextFrame();
    expect(active().textContent).toBe("List");
    // The other keys are left to the browser
    await userEvent.keyboard("x");
    expect(dialog.open).toBe(true);
  });

  it("the button closes it", async () => {
    const { trigger, dialog } = Setup();
    await userEvent.click(trigger);
    await nextFrame();
    expect(dialog.open).toBe(true);
    trigger.click();
    await nextFrame();
    expect(dialog.open).toBe(false);
  });

  it("an item that is a text: Space runs its element", async () => {
    const onclick = vi.fn();
    const el = mount(
      DropdownMenu({ items, ListItem: (item) => item.label, label: "Action" })
    );
    const trigger = el.querySelector("button");
    el.querySelector("[role=menu]").addEventListener("click", onclick);
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await nextFrame();
    await userEvent.keyboard(" ");
    expect(onclick).toHaveBeenCalled();
  });

  itMeetsWcag((design) =>
    DropdownMenu({
      ...design,
      label: "Action",
      items: [{ label: "One" }, { label: "Two" }],
      ListItem: (item) => span(item.label),
    })
  );
});
