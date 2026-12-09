import { describe, it, assert } from "vitest";

import Bau from "../../bau";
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

  it("reads undefined once set to undefined", () => {
    const state = bau.state("");
    state.val = { name: "a" };
    state.val = undefined;
    assert.strictEqual(state.val, undefined);
    state.val = 6;
    assert.equal(state.val, 6);
  });

  // A list replaced: its first array is not kept by the state
  it("does not keep its initial value", async () => {
    let first = [{ name: "a" }];
    const collected = new FinalizationRegistry((resolve) => resolve());
    const done = new Promise((resolve) => collected.register(first, resolve));
    const state = bau.state(first);
    assert.equal(state.val[0].name, "a");
    first = undefined;
    state.val = [{ name: "b" }];
    assert.equal(state.val[0].name, "b");
    await Promise.race([
      done,
      (async () => {
        // Allocations until the first array is collected
        for (let i = 0; i < 200; i++) {
          new Array(1e5).fill({});
          await new Promise((resolve) => setTimeout(resolve));
        }
        throw Error("the first array is still alive");
      })(),
    ]);
  });

  it("states share their accessors", () => {
    const a = bau.state(1);
    const b = bau.state(2);
    assert.isFalse(Object.hasOwn(a, "val"));
    assert.equal(
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(a), "val").get,
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(b), "val").get
    );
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
