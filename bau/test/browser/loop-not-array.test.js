import { describe, it, assert, expect, vi } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame, texts } from "./helpers";

// A loop state that is not an array (null while loading...) has no item
describe("loop state that is not an array", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (items) => {
    const state = bau.state(items);
    const el = mount(bau.loop(state, ul(), (item) => li(item)));
    return { state, el };
  };

  for (const value of [null, undefined, 0]) {
    it(`set to ${value}, the list is empty, then shows a new array`, async () => {
      const { state, el } = render(["a", "b"]);
      state.val = value;
      await nextFrame();
      assert.deepEqual(texts(el), []);

      state.val = ["c"];
      await nextFrame();
      assert.deepEqual(texts(el), ["c"]);
    });
  }

  it("created with null, the list is empty, then shows an array", async () => {
    const { state, el } = render(null);
    assert.deepEqual(texts(el), []);

    state.val = ["a", "b"];
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b"]);
  });

  it("set to null then to an array in the same frame", async () => {
    const { state, el } = render(["a"]);
    state.val = null;
    state.val = ["x", "y"];
    await nextFrame();
    assert.deepEqual(texts(el), ["x", "y"]);
  });

  it("changed then set to null in the same frame", async () => {
    const { state, el } = render(["a"]);
    state.val.push("b");
    state.val = null;
    await nextFrame();
    assert.deepEqual(texts(el), []);
  });
});

// A render that throws while updating must not stop the other updates
describe("render error while updating", () => {
  const bau = Bau();
  const { div, p } = bau.tags;

  it("is logged, the other bindings and the next frames still update", async () => {
    const error = new Error("boom");
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const fail = bau.state(false);
    const count = bau.state(0);
    mount(
      div(
        bau.bind({
          deps: [fail],
          render: () => (fail) => {
            if (fail) throw error;
            return p("ok");
          },
        })
      )
    );
    const el = mount(p(count));

    fail.val = true;
    count.val = 1;
    await nextFrame();
    expect(consoleError).toHaveBeenCalledWith(error);
    assert.equal(el.textContent, "1");

    count.val = 2;
    await nextFrame();
    assert.equal(el.textContent, "2");
    consoleError.mockRestore();
  });
});
