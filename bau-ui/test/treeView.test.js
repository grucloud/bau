import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import treeView from "../treeView";
import {
  context,
  mount,
  nextFrame,
  expectAccessible,
  expectFocusVisible,
  itMeetsWcag,
} from "./helpers";

describe("treeView", () => {
  const { a, span, label, input, div, button } = context.bau.tags;

  const tree = {
    data: { name: "Root" },
    expanded: true,
    children: [
      {
        data: { name: "Menu 1", href: "#menu1" },
        expanded: true,
        children: [{ data: { name: "Sub 1", href: "#sub1" } }],
      },
      {
        data: { name: "Menu 2" },
        children: [{ data: { name: "Sub 2", href: "#sub2" } }],
      },
    ],
  };

  const renderLink = ({ item: { data } }) =>
    data.href ? a({ href: data.href }, data.name) : span(data.name);

  const Setup = ({ renderMenuItem = renderLink, ...props } = {}) => {
    const { TreeView } = treeView(context, { renderMenuItem });
    const el = mount(div(TreeView({ tree, ...props }), button("Next")));
    const toggle = (name) => el.querySelector(`button[aria-label="${name}"]`);
    return { el, toggle };
  };

  it("a nav of lists, a button expands each parent", async () => {
    const { el, toggle } = Setup();
    await nextFrame();
    expect(el.querySelector("nav")).not.toBe(null);
    expect(toggle("Root").getAttribute("aria-expanded")).toBe("true");
    expect(toggle("Menu 1").getAttribute("aria-expanded")).toBe("true");
    expect(toggle("Menu 2").getAttribute("aria-expanded")).toBe("false");
    expect(toggle("Sub 1")).toBe(null);
    const content = document.getElementById(
      toggle("Menu 2").getAttribute("aria-controls")
    );
    expect(content.textContent).toBe("Sub 2");
    expect(content.inert).toBe(true);
    await expectAccessible(el);
  });

  it("the keyboard expands and collapses, the closed items are skipped", async () => {
    const { el, toggle } = Setup();
    await nextFrame();
    toggle("Menu 2").focus();
    expectFocusVisible(toggle("Menu 2"));
    await userEvent.tab();
    // Menu 2 is a text, Sub 2 is hidden
    expect(document.activeElement.textContent).toBe("Next");
    toggle("Menu 2").focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(toggle("Menu 2").getAttribute("aria-expanded")).toBe("true");
    await userEvent.tab();
    expect(document.activeElement.textContent).toBe("Sub 2");
    toggle("Menu 2").focus();
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(toggle("Menu 2").getAttribute("aria-expanded")).toBe("false");
    await expectAccessible(el);
  });

  it("a link item keeps its link, after the button", async () => {
    const { toggle } = Setup();
    await nextFrame();
    toggle("Menu 1").focus();
    await userEvent.tab();
    expect(document.activeElement.getAttribute("href")).toBe("#menu1");
    expect(document.activeElement.hasAttribute("aria-expanded")).toBe(false);
  });

  it("an item with a checkbox: the checkbox checks, the button expands", async () => {
    const renderMenuItem = ({ item: { data } }) =>
      label(
        { onclick: (event) => event.stopPropagation() },
        input({ type: "checkbox", name: data.name }),
        data.name
      );
    const { el, toggle } = Setup({ renderMenuItem });
    await nextFrame();
    const checkbox = el.querySelector('input[name="Menu 2"]');
    expect(checkbox.hasAttribute("aria-expanded")).toBe(false);
    checkbox.focus();
    await userEvent.keyboard(" ");
    await nextFrame();
    expect(checkbox.checked).toBe(true);
    expect(toggle("Menu 2").getAttribute("aria-expanded")).toBe("false");
    toggle("Menu 2").focus();
    await userEvent.keyboard("{Enter}");
    await nextFrame();
    expect(toggle("Menu 2").getAttribute("aria-expanded")).toBe("true");
    await expectAccessible(el);
  });

  it("maxDepth: the children below are not shown, no button", async () => {
    const { el, toggle } = Setup({ maxDepth: 2 });
    await nextFrame();
    expect(toggle("Root")).not.toBe(null);
    expect(toggle("Menu 1")).toBe(null);
    expect(el.textContent).not.toContain("Sub 1");
  });

  it("an item without text: its button is named Toggle", async () => {
    const renderMenuItem = ({ item: { data } }) => span(data.icon ?? data.name);
    const { TreeView } = treeView(context, { renderMenuItem });
    const el = mount(
      TreeView({
        tree: {
          data: { icon: "" },
          children: [{ data: { name: "Child" } }],
        },
      })
    );
    expect(el.querySelector("button").getAttribute("aria-label")).toBe(
      "Toggle"
    );
  });

  const { TreeView } = treeView(context, { renderMenuItem: renderLink });
  itMeetsWcag((design) => TreeView({ ...design, tree }));
});
