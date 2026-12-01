import { describe, it, assert } from "vitest";

import Bau from "../bau";

const sleep = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

describe("loop setItem", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (state) => {
    const el = bau.loop(state, ul(), ({ label }) => li(label));
    document.body.appendChild(el);
    return el;
  };

  it("replaces an item by index", async () => {
    const state = bau.state([{ label: "a" }, { label: "b" }, { label: "c" }]);
    const el = render(state);

    // Swap the first and last items, as in the js-framework-benchmark
    const tmp = state.val[0];
    state.val[0] = state.val[2];
    state.val[2] = tmp;
    await sleep();

    assert.deepEqual(
      [...el.children].map((child) => child.textContent),
      ["c", "b", "a"]
    );
    document.body.removeChild(el);
  });

  it("updates a property of an item", async () => {
    const state = bau.state([{ label: "a" }, { label: "b" }]);
    const el = render(state);

    state.val[1].label = "b !!!";
    await sleep();

    assert.deepEqual(
      [...el.children].map((child) => child.textContent),
      ["a", "b !!!"]
    );
    document.body.removeChild(el);
  });

  it("updates several items in the same frame", async () => {
    const state = bau.state(
      Array.from({ length: 25 }, (_, i) => ({ label: `item ${i}` }))
    );
    const el = render(state);

    // Update every 10th item, as in the js-framework-benchmark
    for (let i = 0; i < state.val.length; i += 10) {
      state.val[i].label = state.val[i].label + " !!!";
    }
    await sleep();

    const labels = [...el.children].map((child) => child.textContent);
    assert.equal(labels[0], "item 0 !!!");
    assert.equal(labels[1], "item 1");
    assert.equal(labels[10], "item 10 !!!");
    assert.equal(labels[20], "item 20 !!!");
    document.body.removeChild(el);
  });

  it("applies a push and a setItem made in the same frame", async () => {
    const state = bau.state([{ label: "a" }, { label: "b" }]);
    const el = render(state);

    state.val.push({ label: "c" });
    state.val[0].label = "a !!!";
    await sleep();

    assert.deepEqual(
      [...el.children].map((child) => child.textContent),
      ["a !!!", "b", "c"]
    );
    document.body.removeChild(el);
  });

  it("applies several pushes made in the same frame", async () => {
    const state = bau.state([{ label: "a" }]);
    const el = render(state);

    state.val.push({ label: "b" });
    state.val.push({ label: "c" });
    await sleep();

    assert.deepEqual(
      [...el.children].map((child) => child.textContent),
      ["a", "b", "c"]
    );
    document.body.removeChild(el);
  });
});
