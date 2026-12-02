import { describe, it, assert } from "vitest";

import Bau from "../bau";
import { mount, nextFrame } from "./helpers";

describe("state", () => {
  const bau = Bau();
  const { p } = bau.tags;

  for (const [name, initial, next] of [
    ["string", "foo", "bar"],
    ["number", 0, 1],
    ["boolean", false, true],
  ]) {
    it(`holds a ${name}`, () => {
      const state = bau.state(initial);
      assert.strictEqual(state.val, initial);
      state.val = next;
      assert.strictEqual(state.val, next);
    });
  }

  it("undefined when created without a value", () => {
    assert.strictEqual(bau.state().val, undefined);
  });

  it("updates the elements showing it", async () => {
    const count = bau.state(0);
    const el = mount(p(count));
    count.val++;
    await nextFrame();
    assert.equal(el.textContent, "1");
  });

  it("setting the same value does not re-render", async () => {
    const count = bau.state(0);
    let renders = 0;
    mount(p(() => (renders++, count.val)));
    count.val = 0;
    await nextFrame();
    assert.equal(renders, 1);
  });

  it("onUpdate is called with the old and the new value", () => {
    const calls = [];
    const state = bau.state("a", {
      onUpdate: (oldVal, newVal) => calls.push([oldVal, newVal]),
    });
    state.val = "b";
    assert.deepEqual(calls, [["a", "b"]]);
  });
});
