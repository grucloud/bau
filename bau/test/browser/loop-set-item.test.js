import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame, texts } from "./helpers";

describe("loop setItem", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (state) =>
    mount(bau.loop(state, ul(), ({ label }) => li(label)));
  const items = (...labels) => bau.state(labels.map((label) => ({ label })));

  it("replaces an item by index", async () => {
    const state = items("a", "b", "c");
    const el = render(state);

    // Swap the first and last items, as in the js-framework-benchmark
    const first = state.val[0];
    state.val[0] = state.val[2];
    state.val[2] = first;
    await nextFrame();

    assert.deepEqual(texts(el), ["c", "b", "a"]);
  });

  it("updates a property of an item", async () => {
    const state = items("a", "b");
    const el = render(state);

    state.val[1].label = "b !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["a", "b !!!"]);
  });

  it("updates several items in the same frame", async () => {
    const state = items(...Array.from({ length: 25 }, (_, i) => `item ${i}`));
    const el = render(state);

    // Update every 10th item, as in the js-framework-benchmark
    for (let i = 0; i < state.val.length; i += 10) {
      state.val[i].label += " !!!";
    }
    await nextFrame();

    const labels = texts(el);
    assert.equal(labels[0], "item 0 !!!");
    assert.equal(labels[1], "item 1");
    assert.equal(labels[10], "item 10 !!!");
    assert.equal(labels[20], "item 20 !!!");
  });

  it("applies a push and a setItem made in the same frame", async () => {
    const state = items("a", "b");
    const el = render(state);

    state.val.push({ label: "c" });
    state.val[0].label = "a !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["a !!!", "b", "c"]);
  });

  it("applies several pushes made in the same frame", async () => {
    const state = items("a");
    const el = render(state);

    state.val.push({ label: "b" });
    state.val.push({ label: "c" });
    await nextFrame();

    assert.deepEqual(texts(el), ["a", "b", "c"]);
  });

  // An item added without the proxy, the array of the state itself: bau
  // does not know it, it has no element. A change of its properties is left
  // out, the other items are still updated.
  it("a property of an item without element is left out", async () => {
    const state = items("a", "b");
    const el = render(state);

    state.val._bauRaw.push({ label: "c" });
    state.val[0].label = "a !!!";
    state.val[2].label = "c !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["a !!!", "b"]);
  });

  // The proxy of an item knows its index: after a sort, a reverse, a
  // splice..., a change of its properties is still at its index now
  it("updates a property of an item after it moved", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    // Its proxy, made at index 0
    state.val[0].label;
    state.val.reverse();
    await nextFrame();

    state.val[2].label = "a !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["c", "b", "a !!!"]);
  });

  it("updates an item through a proxy kept since it moved", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    const first = state.val[0];
    state.val.reverse();
    await nextFrame();

    first.label = "a !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["c", "b", "a !!!"]);
  });

  it("a proxy of an item removed changes nothing", async () => {
    const state = items("a", "b", "c");
    const el = render(state);
    const first = state.val[0];
    state.val.shift();
    await nextFrame();

    first.label = "a !!!";
    await nextFrame();

    assert.deepEqual(texts(el), ["b", "c"]);
  });

  // Set the last index first: the two elements are placed before the same
  // next sibling, in the order of their indexes
  it("swaps two adjacent items, the last index set first", async () => {
    const state = items("a", "b", "c", "d");
    const el = render(state);

    const second = state.val[1];
    state.val[1] = state.val[2];
    state.val[2] = second;
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "c", "b", "d"]);

    const third = state.val[2];
    state.val[2] = state.val[1];
    state.val[1] = third;
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "c", "d"]);
  });
});
