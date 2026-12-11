import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import alertStack from "../alertStack";
import alert from "../alert";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("alertStack", () => {
  const { Alert } = alert(context);
  // A stack of its own in the page, its controls, and add(text) for an alert
  // of a text
  const mountStack = ({ options = { limit: 2 }, props } = {}) => {
    const { AlertStack, add, remove } = alertStack(context, options);
    const el = mount(AlertStack(props));
    const addText = (text) =>
      add({ Component: () => Alert({ color: "success" }, text) });
    return { el, add, remove, addText };
  };

  it("adds alerts with add(), up to the limit, removed on a click", async () => {
    const { el, addText: add } = mountStack();
    add("One");
    add("Two");
    add("Three");
    await nextFrame();
    // Not the ones leaving
    const alerts = () =>
      [...el.querySelectorAll(":not([inert]) > [role=alert] .content")].map(
        (a) => a.textContent
      );
    expect(alerts()).toEqual(["Two", "Three"]);
    await userEvent.click(el.querySelector("[role=alert]"));
    await nextFrame();
    expect(alerts()).toHaveLength(1);
    await expectAccessible(el);
  });

  it("removed after a while, or with remove(); unmounted, its alerts are dropped", async () => {
    const {
      el,
      add: addWith,
      addText: add,
      remove,
    } = mountStack({ options: { deleteAfterDuration: 50 } });
    await nextFrame();
    add("Soon gone");
    await nextFrame();
    expect(el.textContent).toContain("Soon gone");
    await vi.waitFor(() => expect(el.textContent).not.toContain("Soon gone"));
    const id = "kept";
    addWith({ id, Component: () => Alert("Kept") });
    await nextFrame();
    remove({ id });
    await vi.waitFor(() => expect(el.textContent).not.toContain("Kept"));
    add("Dropped");
    await nextFrame();
    el.remove();
    await nextFrame();
    expect(el.textContent).toBe("");
  });

  it("the default options", async () => {
    const { el, addText: add } = mountStack({ options: undefined });
    await nextFrame();
    add("Default");
    await nextFrame();
    expect(el.textContent).toContain("Default");
  });

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  it("a polite live region, empty at first", async () => {
    const { el } = mountStack();
    expect(el.getAttribute("aria-live")).toBe("polite");
    expect(el.textContent).toBe("");
  });

  it("rendered twice, one stack: each element shows its alert once", async () => {
    const { AlertStack, add: addWith } = alertStack(context);
    const first = mount(AlertStack());
    const second = mount(AlertStack());
    addWith({ Component: () => Alert("Once") });
    await nextFrame();
    expect(first.querySelectorAll("[role=alert]")).toHaveLength(1);
    expect(second.querySelectorAll("[role=alert]")).toHaveLength(1);
  });

  it("removed early: its timer does not remove the next alert of the same id", async () => {
    const {
      el,
      add: addWith,
      remove,
    } = mountStack({ options: { deleteAfterDuration: 100 } });
    addWith({ id: "saved", Component: () => Alert("First") });
    await wait(50);
    remove({ id: "saved" });
    addWith({ id: "saved", Component: () => Alert("Second") });
    await wait(70);
    await nextFrame();
    expect(el.textContent).toContain("Second");
  });

  it("hovered or focused, it stays; it goes once left", async () => {
    const { el, add: addWith } = mountStack({
      options: { deleteAfterDuration: 50 },
    });
    addWith({
      Component: ({ onRemove }) => Alert({ onRemove }, "Read me"),
    });
    await nextFrame();
    const item = el.firstElementChild.firstElementChild;
    // The pointer on the alert, then out
    item.dispatchEvent(new MouseEvent("mouseenter"));
    await wait(100);
    expect(el.textContent).toContain("Read me");
    item.dispatchEvent(new MouseEvent("mouseleave"));
    el.querySelector("button").focus();
    await wait(100);
    expect(el.textContent).toContain("Read me");
    el.querySelector("button").blur();
    await vi.waitFor(() => expect(el.textContent).not.toContain("Read me"));
  });

  it("the keyboard dismisses it: its Close button, or Escape", async () => {
    const { el, add: addWith } = mountStack();
    addWith({
      Component: ({ onRemove }) => Alert({ onRemove }, "Closed"),
    });
    addWith({
      Component: ({ onRemove }) => Alert({ onRemove }, "Escaped"),
    });
    await nextFrame();
    const [closed, escaped] = el.querySelectorAll("button");
    closed.focus();
    await userEvent.keyboard("{Enter}");
    await vi.waitFor(() => expect(el.textContent).not.toContain("Closed"));
    escaped.focus();
    await userEvent.keyboard("{Escape}");
    await vi.waitFor(() => expect(el.textContent).not.toContain("Escaped"));
  });

  it("leaving: animated, out of reach meanwhile, then removed", async () => {
    const { el, add: addWith, remove } = mountStack();
    addWith({ id: "bye", Component: () => Alert("Bye") });
    await nextFrame();
    const item = el.firstElementChild.firstElementChild;
    remove({ id: "bye" });
    await nextFrame();
    expect(item.isConnected).toBe(true);
    expect(item.inert).toBe(true);
    expect(item.getAnimations().map((a) => a.animationName)).toHaveLength(1);
    // Removed again while leaving: nothing more
    item.click();
    await vi.waitFor(() => expect(item.isConnected).toBe(false));
  });

  it("added again while leaving: the new one stays", async () => {
    const { el, add: addWith, remove } = mountStack();
    addWith({ id: "saved", Component: () => Alert("Old") });
    await nextFrame();
    remove({ id: "saved" });
    addWith({ id: "saved", Component: () => Alert("New") });
    await wait(1100);
    expect(el.textContent).toContain("New");
    expect(el.textContent).not.toContain("Old");
  });

  it("without an animation: removed at once", async () => {
    const {
      el,
      add: addWith,
      remove,
    } = mountStack({ props: { class: "no-animation" } });
    const style = document.head.appendChild(
      Object.assign(document.createElement("style"), {
        textContent: ".no-animation * { animation: none !important; }",
      })
    );
    try {
      addWith({ id: "still", Component: () => Alert("Still") });
      await nextFrame();
      remove({ id: "still" });
      await nextFrame();
      await nextFrame();
      expect(el.textContent).not.toContain("Still");
    } finally {
      style.remove();
    }
  });

  it("the limit counts the alerts shown, not the ones leaving", async () => {
    const { el, addText: add } = mountStack();
    add("One");
    add("Two");
    await nextFrame();
    // One leaves for Three, Two for Four
    add("Three");
    await nextFrame();
    add("Four");
    await nextFrame();
    const shown = [
      ...el.querySelectorAll(":not([inert]) > [role=alert] .content"),
    ].map((a) => a.textContent);
    expect(shown).toEqual(["Three", "Four"]);
  });

  it("added and removed, or replaced, before it is drawn", async () => {
    const { el, add: addWith, remove } = mountStack();
    addWith({ id: "gone", Component: () => Alert("Gone") });
    remove({ id: "gone" });
    addWith({ id: "twice", Component: () => Alert("First") });
    addWith({ id: "twice", Component: () => Alert("Second") });
    await nextFrame();
    expect(el.textContent).not.toContain("Gone");
    expect(el.textContent).not.toContain("First");
    expect(el.textContent).toContain("Second");
  });

  it("an id not shown: remove() does nothing", async () => {
    const { el, addText: add, remove } = mountStack();
    add("Kept");
    await nextFrame();
    remove({ id: "unknown" });
    await nextFrame();
    expect(el.textContent).toContain("Kept");
  });
});
