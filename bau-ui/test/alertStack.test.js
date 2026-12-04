import { describe, it, expect, vi } from "vitest";
import { userEvent } from "vitest/browser";

import alertStack from "../alertStack";
import alert from "../alert";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("alertStack", () => {
  const AlertStack = alertStack(context, { limit: 2 });
  const Alert = alert(context);
  const add = (text) =>
    document.dispatchEvent(
      new CustomEvent("alert.add", {
        detail: { Component: () => Alert({ color: "success" }, text) },
      })
    );

  it("adds alerts on alert.add, up to the limit, removed on a click", async () => {
    const el = mount(AlertStack());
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

  it("removed after a while, or on alert.remove; unmounted, it listens no more", async () => {
    const Stack = alertStack(context, { deleteAfterDuration: 50 });
    const el = mount(Stack());
    await nextFrame();
    add("Soon gone");
    await nextFrame();
    expect(el.textContent).toContain("Soon gone");
    await vi.waitFor(() => expect(el.textContent).not.toContain("Soon gone"));
    const id = "kept";
    document.dispatchEvent(
      new CustomEvent("alert.add", {
        detail: { id, Component: () => Alert("Kept") },
      })
    );
    await nextFrame();
    document.dispatchEvent(new CustomEvent("alert.remove", { detail: { id } }));
    await vi.waitFor(() => expect(el.textContent).not.toContain("Kept"));
    el.remove();
    await nextFrame();
    add("Not shown");
    await nextFrame();
    expect(el.textContent).toBe("");
  });

  it("the default options", async () => {
    const el = mount(alertStack(context)());
    await nextFrame();
    add("Default");
    await nextFrame();
    expect(el.textContent).toContain("Default");
  });

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const addWith = (detail) =>
    document.dispatchEvent(new CustomEvent("alert.add", { detail }));

  it("a polite live region, empty at first", async () => {
    const el = mount(AlertStack());
    expect(el.getAttribute("aria-live")).toBe("polite");
    expect(el.textContent).toBe("");
  });

  it("two stacks of a factory: each shows an alert once", async () => {
    const first = mount(AlertStack());
    const second = mount(AlertStack());
    add("Once");
    await nextFrame();
    expect(first.querySelectorAll("[role=alert]")).toHaveLength(1);
    expect(second.querySelectorAll("[role=alert]")).toHaveLength(1);
  });

  it("removed early: its timer does not remove the next alert of the same id", async () => {
    const Stack = alertStack(context, { deleteAfterDuration: 100 });
    const el = mount(Stack());
    addWith({ id: "saved", Component: () => Alert("First") });
    await wait(50);
    document.dispatchEvent(
      new CustomEvent("alert.remove", { detail: { id: "saved" } })
    );
    addWith({ id: "saved", Component: () => Alert("Second") });
    await wait(70);
    await nextFrame();
    expect(el.textContent).toContain("Second");
  });

  it("hovered or focused, it stays; it goes once left", async () => {
    const Stack = alertStack(context, { deleteAfterDuration: 50 });
    const el = mount(Stack());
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
    const el = mount(AlertStack());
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
    const el = mount(AlertStack());
    addWith({ id: "bye", Component: () => Alert("Bye") });
    await nextFrame();
    const item = el.firstElementChild.firstElementChild;
    document.dispatchEvent(
      new CustomEvent("alert.remove", { detail: { id: "bye" } })
    );
    await nextFrame();
    expect(item.isConnected).toBe(true);
    expect(item.inert).toBe(true);
    expect(item.getAnimations().map((a) => a.animationName)).toHaveLength(1);
    // Removed again while leaving: nothing more
    item.click();
    await vi.waitFor(() => expect(item.isConnected).toBe(false));
  });

  it("added again while leaving: the new one stays", async () => {
    const el = mount(AlertStack());
    addWith({ id: "saved", Component: () => Alert("Old") });
    await nextFrame();
    document.dispatchEvent(
      new CustomEvent("alert.remove", { detail: { id: "saved" } })
    );
    addWith({ id: "saved", Component: () => Alert("New") });
    await wait(1100);
    expect(el.textContent).toContain("New");
    expect(el.textContent).not.toContain("Old");
  });

  it("without an animation: removed at once", async () => {
    const el = mount(AlertStack({ class: "no-animation" }));
    const style = document.head.appendChild(
      Object.assign(document.createElement("style"), {
        textContent: ".no-animation * { animation: none !important; }",
      })
    );
    try {
      addWith({ id: "still", Component: () => Alert("Still") });
      await nextFrame();
      document.dispatchEvent(
        new CustomEvent("alert.remove", { detail: { id: "still" } })
      );
      await nextFrame();
      await nextFrame();
      expect(el.textContent).not.toContain("Still");
    } finally {
      style.remove();
    }
  });

  it("the limit counts the alerts shown, not the ones leaving", async () => {
    const el = mount(AlertStack());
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
    const el = mount(AlertStack());
    addWith({ id: "gone", Component: () => Alert("Gone") });
    document.dispatchEvent(
      new CustomEvent("alert.remove", { detail: { id: "gone" } })
    );
    addWith({ id: "twice", Component: () => Alert("First") });
    addWith({ id: "twice", Component: () => Alert("Second") });
    await nextFrame();
    expect(el.textContent).not.toContain("Gone");
    expect(el.textContent).not.toContain("First");
    expect(el.textContent).toContain("Second");
  });

  it("an id not shown: alert.remove does nothing", async () => {
    const el = mount(AlertStack());
    add("Kept");
    await nextFrame();
    document.dispatchEvent(
      new CustomEvent("alert.remove", { detail: { id: "unknown" } })
    );
    await nextFrame();
    expect(el.textContent).toContain("Kept");
  });
});
