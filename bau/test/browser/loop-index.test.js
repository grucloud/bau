import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame, texts } from "./helpers";

// bau.loop passes the item and its index to the render function
describe("loop index", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (state) =>
    mount(bau.loop(state, ul(), (item, index) => li(`${index}:${item}`)));

  it("initial items", () => {
    const el = render(bau.state(["a", "b"]));
    assert.deepEqual(texts(el), ["0:a", "1:b"]);
  });

  it("push", async () => {
    const state = bau.state(["a", "b"]);
    const el = render(state);
    state.val.push("c");
    await nextFrame();
    state.val.push("d", "e");
    await nextFrame();
    assert.deepEqual(texts(el), ["0:a", "1:b", "2:c", "3:d", "4:e"]);
  });

  it("push into an empty array", async () => {
    const state = bau.state([]);
    const el = render(state);
    state.val.push("a");
    await nextFrame();
    assert.deepEqual(texts(el), ["0:a"]);
  });

  it("unshift", async () => {
    const state = bau.state(["c"]);
    const el = render(state);
    state.val.unshift("a", "b");
    await nextFrame();
    // The new items get their index; existing rows are not re-rendered and
    // keep the index they were rendered with
    assert.deepEqual(texts(el), ["0:a", "1:b", "0:c"]);
  });

  it("splice", async () => {
    const state = bau.state(["a", "c"]);
    const el = render(state);
    state.val.splice(1, 0, "b");
    await nextFrame();
    assert.deepEqual(texts(el), ["0:a", "1:b", "1:c"]);
  });

  it("splice with a negative start", async () => {
    const state = bau.state(["a", "c"]);
    const el = render(state);
    state.val.splice(-1, 0, "b");
    await nextFrame();
    assert.deepEqual(texts(el), ["0:a", "1:b", "1:c"]);
  });
});
