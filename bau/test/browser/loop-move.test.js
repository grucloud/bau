import { describe, it, assert, afterEach } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

// A loop moves the elements of the items kept: with moveBefore, where the
// browser has it, they keep their state, the focus of an input in them
// included. insertBefore would remove them first: the focus is lost.
describe("loop moves", () => {
  const bau = Bau();
  const { ul, li, input } = bau.tags;

  const items = (...ids) => bau.state(ids.map((id) => ({ id })));
  const render = (state) =>
    mount(
      bau.loop(state, ul(), ({ id }) => li(input({ name: id })), {
        key: ({ id }) => id,
      })
    );
  const names = (el) => [...el.querySelectorAll("input")].map((i) => i.name);

  const moveBefore = Element.prototype.moveBefore;
  afterEach(() => {
    if (moveBefore) Element.prototype.moveBefore = moveBefore;
  });

  it("a moved input keeps the focus, items assigned", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    const a = el.querySelector("[name=a]");
    a.focus();

    state.val = [{ id: "b" }, { id: "c" }, { id: "a" }];
    await nextFrame();

    assert.deepEqual(names(el), ["b", "c", "a"]);
    assert.equal(el.querySelector("[name=a]"), a);
    assert.equal(document.activeElement, a);
  });

  it("a moved input keeps the focus, items swapped", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    const c = el.querySelector("[name=c]");
    c.focus();

    const first = state.val[0];
    state.val[0] = state.val[2];
    state.val[2] = first;
    await nextFrame();

    assert.deepEqual(names(el), ["c", "b", "a"]);
    assert.equal(document.activeElement, c);
  });

  it("a moved input keeps the focus, items spliced", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    const a = el.querySelector("[name=a]");
    a.focus();

    // As the list-drag-drop example: the item removed, then inserted
    const [item] = state.val.splice(0, 1);
    state.val.splice(2, 0, item);
    await nextFrame();

    assert.deepEqual(names(el), ["b", "c", "a"]);
    assert.equal(document.activeElement, a);
  });

  it("without moveBefore, the elements are still moved", async () => {
    delete Element.prototype.moveBefore;
    const state = items("a", "b", "c");
    const el = render(state);
    const a = el.querySelector("[name=a]");

    state.val = [{ id: "c" }, { id: "b" }, { id: "a" }];
    await nextFrame();

    assert.deepEqual(names(el), ["c", "b", "a"]);
    assert.equal(el.querySelector("[name=a]"), a);
  });
});
