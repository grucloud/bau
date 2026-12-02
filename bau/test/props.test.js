import { describe, it, assert, expect, vi } from "vitest";

import Bau from "../bau";
import { nextFrame } from "./frame";

describe("props", () => {
  const bau = Bau();
  const { div, input } = bau.tags;

  it("null and undefined props are not set", () => {
    const el = div({ title: null, "data-x": undefined, value: undefined });
    assert.equal(el.outerHTML, "<div></div>");
  });

  it("a property is set, an unknown name becomes an attribute", () => {
    const el = input({ value: "hello", "data-id": 1 });
    assert.equal(el.value, "hello");
    assert.equal(el.getAttribute("data-id"), "1");
  });

  it("a state prop follows the state", async () => {
    const title = bau.state("a");
    const el = div({ title });
    assert.equal(el.title, "a");
    document.body.append(el);
    title.val = "b";
    await nextFrame();
    assert.equal(el.title, "b");
    el.remove();
  });

  it("a function prop is re-run when the states it reads change", async () => {
    const count = bau.state(1);
    const el = div({ "data-count": () => count.val * 2 });
    assert.equal(el.getAttribute("data-count"), "2");
    document.body.append(el);
    count.val = 2;
    await nextFrame();
    assert.equal(el.getAttribute("data-count"), "4");
    el.remove();
  });

  it("an event handler is not called on creation", () => {
    const onclick = vi.fn();
    div({ onclick });
    expect(onclick).not.toHaveBeenCalled();
  });

  it("a derived prop renders from its deps", async () => {
    const visible = bau.state(true);
    const el = div({
      class: {
        deps: [visible],
        renderProp: () => (visible) => ["box", visible && "visible"],
      },
    });
    assert.equal(el.className, "box visible");
    document.body.append(el);
    visible.val = false;
    await nextFrame();
    assert.equal(el.className, "box");
    el.remove();
  });

  it("bauUpdate is stored on the element", () => {
    const bauUpdate = () => {};
    const el = div({ bauUpdate });
    assert.equal(el.bauUpdate, bauUpdate);
    assert.equal(el.getAttribute("bauUpdate"), null);
  });

  it("bauCreated is called with the element", () => {
    const bauCreated = vi.fn();
    const el = div({ bauCreated });
    expect(bauCreated).toHaveBeenCalledWith({ element: el });
  });

  it("bauChildMutated is called when a child is added", async () => {
    const bauChildMutated = vi.fn();
    const el = div({ bauChildMutated });
    el.append(div());
    // Mutation observers run in a microtask
    await Promise.resolve();
    expect(bauChildMutated).toHaveBeenCalledTimes(1);
    assert.equal(bauChildMutated.mock.calls[0][0].element, el);
  });

  it("bauMounted and bauUnmounted", async () => {
    const bauMounted = vi.fn();
    const bauUnmounted = vi.fn();
    const el = div({ bauMounted, bauUnmounted });
    document.body.append(el);
    await nextFrame();
    expect(bauMounted).toHaveBeenCalledWith({ element: el });
    el.remove();
    await nextFrame();
    expect(bauUnmounted).toHaveBeenCalledWith({ element: el });
  });

  it("autofocus focuses the element once it is in the document", async () => {
    const el = input({ autofocus: true });
    document.body.append(el);
    await nextFrame();
    assert.equal(document.activeElement, el);
    el.remove();
  });
});
