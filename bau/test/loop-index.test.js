import { describe, it, assert } from "vitest";

import Bau from "../bau";

const sleep = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

// bau.loop passes the item and its index to the render function
describe("loop index", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (state) => {
    const el = bau.loop(state, ul(), (item, index) => li(`${index}:${item}`));
    document.body.appendChild(el);
    return el;
  };
  const texts = (el) => [...el.children].map((child) => child.textContent);

  it("initial items", () => {
    const el = render(bau.state(["a", "b"]));
    assert.deepEqual(texts(el), ["0:a", "1:b"]);
    el.remove();
  });

  it("push", async () => {
    const state = bau.state(["a", "b"]);
    const el = render(state);
    state.val.push("c");
    await sleep();
    state.val.push("d", "e");
    await sleep();
    assert.deepEqual(texts(el), ["0:a", "1:b", "2:c", "3:d", "4:e"]);
    el.remove();
  });

  it("push into an empty array", async () => {
    const state = bau.state([]);
    const el = render(state);
    state.val.push("a");
    await sleep();
    assert.deepEqual(texts(el), ["0:a"]);
    el.remove();
  });

  it("unshift", async () => {
    const state = bau.state(["c"]);
    const el = render(state);
    state.val.unshift("a", "b");
    await sleep();
    // The new items get their index; existing rows are not re-rendered
    assert.deepEqual(texts(el).slice(0, 2), ["0:a", "1:b"]);
    el.remove();
  });

  it("splice", async () => {
    const state = bau.state(["a", "c"]);
    const el = render(state);
    state.val.splice(1, 0, "b");
    await sleep();
    assert.equal(texts(el)[1], "1:b");
    el.remove();
  });
});
