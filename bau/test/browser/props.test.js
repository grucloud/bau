import { describe, it, assert, expect, vi } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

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
    mount(el);
    title.val = "b";
    await nextFrame();
    assert.equal(el.title, "b");
  });

  it("a function prop is re-run when the states it reads change", async () => {
    const count = bau.state(1);
    const el = div({ "data-count": () => count.val * 2 });
    assert.equal(el.getAttribute("data-count"), "2");
    mount(el);
    count.val = 2;
    await nextFrame();
    assert.equal(el.getAttribute("data-count"), "4");
  });

  it("an event handler is not called on creation", () => {
    const onclick = vi.fn();
    const oncustom = vi.fn();
    div({ onclick });
    div({ oncustom });
    expect(onclick).not.toHaveBeenCalled();
    expect(oncustom).not.toHaveBeenCalled();
  });

  it("an event handler with renderProp follows its dependencies", async () => {
    const first = vi.fn();
    const second = vi.fn();
    const handler = bau.state(first);
    const onclick = Object.assign(() => {}, {
      deps: [handler],
      renderProp: () => (current) => current,
    });
    const el = mount(div({ onclick }));
    el.click();
    expect(first).toHaveBeenCalledTimes(1);

    handler.val = second;
    await nextFrame();
    el.click();
    expect(second).toHaveBeenCalledTimes(1);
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
    mount(el);
    visible.val = false;
    await nextFrame();
    assert.equal(el.className, "box");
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
    mount(el);
    await nextFrame();
    expect(bauMounted).toHaveBeenCalledWith({ element: el });
    el.remove();
    await nextFrame();
    expect(bauUnmounted).toHaveBeenCalledWith({ element: el });
  });

  it("bauUnmounted is called once, when a parent is removed", async () => {
    const bauUnmounted = vi.fn();
    const el = div({ bauUnmounted });
    const other = div();
    const parent = mount(div(div(el), other));
    await nextFrame();
    other.remove();
    await nextFrame();
    expect(bauUnmounted).not.toHaveBeenCalled();
    parent.remove();
    await nextFrame();
    document.body.append(parent);
    parent.remove();
    await nextFrame();
    expect(bauUnmounted).toHaveBeenCalledTimes(1);
    expect(bauUnmounted).toHaveBeenCalledWith({ element: el });
  });

  it("several elements with bauUnmounted share cleanup independently", async () => {
    const firstUnmounted = vi.fn();
    const secondUnmounted = vi.fn();
    const first = mount(div({ bauUnmounted: firstUnmounted }));
    const second = mount(div({ bauUnmounted: secondUnmounted }));
    await nextFrame();
    // Adding nodes does not trigger unmount cleanup
    first.append(div());
    await nextFrame();
    expect(firstUnmounted).not.toHaveBeenCalled();
    expect(secondUnmounted).not.toHaveBeenCalled();
    // Removing one keeps watching the other
    first.remove();
    await nextFrame();
    expect(firstUnmounted).toHaveBeenCalledTimes(1);
    expect(secondUnmounted).not.toHaveBeenCalled();
    second.remove();
    await nextFrame();
    expect(secondUnmounted).toHaveBeenCalledTimes(1);
  });

  it("bauMounted is called for an element inserted a frame later", async () => {
    const bauMounted = vi.fn();
    const el = div({ bauMounted });
    await new Promise((resolve) => requestAnimationFrame(resolve));
    mount(el);
    await nextFrame();
    await nextFrame();
    expect(bauMounted).toHaveBeenCalledWith({ element: el });
  });

  it("bauMounted gets the layout, and a state set there is rendered before the paint", async () => {
    const width = bau.state(0);
    let measured;
    const el = div(
      {
        style: "width: 200px",
        bauMounted: ({ element }) => {
          measured = element.getBoundingClientRect().width;
          width.val = measured;
        },
      },
      () => `${width.val}`
    );
    mount(el);
    assert.equal(el.textContent, "0");
    // Registered after bauMounted's frame callback: runs after it, in the
    // same frame, before the paint
    const textBeforePaint = await new Promise((resolve) =>
      requestAnimationFrame(() => resolve(el.textContent))
    );
    assert.equal(measured, 200);
    assert.equal(textBeforePaint, "200");
  });

  it("bauMounted is not called for an element never inserted", async () => {
    const bauMounted = vi.fn();
    div({ bauMounted });
    await nextFrame();
    await nextFrame();
    await nextFrame();
    expect(bauMounted).not.toHaveBeenCalled();
  });

  it("an element with bauMounted only can be removed", async () => {
    const bauMounted = vi.fn();
    const el = mount(div({ bauMounted }));
    await nextFrame();
    el.remove();
    await nextFrame();
    expect(bauMounted).toHaveBeenCalledTimes(1);
  });

  it("autofocus focuses the element once it is in the document", async () => {
    const el = input({ autofocus: true });
    mount(el);
    await nextFrame();
    assert.equal(document.activeElement, el);
  });

  it("autoFocus, an attribute in another case, focuses the element", async () => {
    const el = input({ autoFocus: "" });
    mount(el);
    await nextFrame();
    assert.equal(document.activeElement, el);
  });

  it("an element without autofocus is not focused", async () => {
    const other = mount(input({ autofocus: true }));
    await nextFrame();
    mount(input({ title: "no focus" }));
    await nextFrame();
    assert.equal(document.activeElement, other);
  });
});

// A class bound to a state shared by many elements, as the selected row of a
// table: an update writes the attribute only on the elements it changes
describe("an attribute bound to a state", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const rows = (selected) =>
    mount(
      ul(
        [1, 2, 3].map((id) =>
          li({ class: () => (selected.val == id ? "danger" : "") })
        )
      )
    );

  // Records the attributes written on the children of an element
  const watch = (element) => {
    const written = [];
    const observer = new MutationObserver((records) =>
      written.push(...records.map(({ target }) => target))
    );
    observer.observe(element, { attributes: true, subtree: true });
    return () => {
      written.push(...observer.takeRecords().map(({ target }) => target));
      observer.disconnect();
      return written;
    };
  };

  it("is written only where its value changes", async () => {
    const selected = bau.state(1);
    const el = rows(selected);
    await nextFrame();
    const done = watch(el);
    selected.val = 2;
    await nextFrame();
    const [first, second] = el.children;
    assert.sameMembers(done(), [first, second]);
    assert.deepEqual(
      [...el.children].map((li) => li.className),
      ["", "danger", ""]
    );
  });

  it("is written again when changed from outside", async () => {
    const selected = bau.state(1);
    const el = rows(selected);
    const third = el.children[2];
    third.setAttribute("class", "other");
    selected.val = 2;
    await nextFrame();
    assert.equal(third.className, "");
  });

  it("null or undefined: no attribute, removed when it becomes null", async () => {
    const on = bau.state(false);
    const el = mount(li({ class: () => (on.val ? "on" : null) }));
    assert.isFalse(el.hasAttribute("class"));
    on.val = true;
    await nextFrame();
    assert.equal(el.getAttribute("class"), "on");
    on.val = false;
    await nextFrame();
    assert.isFalse(el.hasAttribute("class"));
  });

  it("a state set to null removes its attribute", async () => {
    const title = bau.state("a");
    const el = mount(li({ "data-title": title }));
    assert.equal(el.getAttribute("data-title"), "a");
    title.val = null;
    await nextFrame();
    assert.isFalse(el.hasAttribute("data-title"));
  });

  it("a list of classes is compared once joined", async () => {
    const on = bau.state(true);
    const other = bau.state(0);
    const el = mount(
      li({ class: () => (other.val, ["row", on.val && "on"]) })
    );
    assert.equal(el.className, "row on");
    const done = watch(el.parentNode);
    other.val++;
    await nextFrame();
    assert.deepEqual(done(), []);
    on.val = false;
    await nextFrame();
    assert.equal(el.className, "row");
  });
});
