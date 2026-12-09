import { vi, describe, it, assert, expect } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

describe("derive", () => {
  const bau = Bau();
  const { p } = bau.tags;

  it("computes from a state, synchronously", () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    assert.equal(b.val, 2);
    a.val++;
    assert.equal(b.val, 3);
  });

  it("updates the elements showing it", async () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    const el = mount(p(p(a), p(b)));
    assert.equal(el.outerHTML, "<p><p>1</p><p>2</p></p>");

    a.val++;
    await nextFrame();
    assert.equal(el.outerHTML, "<p><p>2</p><p>3</p></p>");
  });

  it("a derive of a derive", () => {
    const a = bau.state(2);
    const computeB = vi.fn(() => a.val ** 2);
    const b = bau.derive(computeB);
    const computeC = vi.fn(() => b.val ** 2);
    const c = bau.derive(computeC);
    assert.equal(c.val, 16);

    a.val = 3;
    assert.equal(b.val, 9);
    assert.equal(c.val, 81);
    expect(computeB).toHaveBeenCalledTimes(2);
    expect(computeC).toHaveBeenCalledTimes(2);
  });

  it("reads a state and a derive of it", () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    const compute = vi.fn(() => a.val + b.val);
    const sum = bau.derive(compute);

    a.val++;
    assert.equal(sum.val, 5);
    expect(compute).toHaveBeenCalledTimes(2);
  });

  it("is recomputed once when several of its states change", () => {
    const a = bau.state(1);
    const b = bau.state(1);
    const compute = vi.fn(() => a.val + b.val);
    const sum = bau.derive(compute);

    a.val++;
    b.val++;
    assert.equal(sum.val, 4);
    expect(compute).toHaveBeenCalledTimes(2);
  });

  it("is not recomputed when another state changes", () => {
    const a = bau.state(0);
    const other = bau.state(0);
    const compute = vi.fn(() => a.val);
    const derived = bau.derive(compute);
    assert.strictEqual(derived.val, 0);
    assert.strictEqual(derived.val, 0);
    expect(compute).toHaveBeenCalledTimes(1);

    other.val++;
    assert.strictEqual(derived.val, 0);
    expect(compute).toHaveBeenCalledTimes(1);
  });

  it("is recomputed once per change", async () => {
    const a = bau.state(0);
    const compute = vi.fn(() => a.val + 1);
    const derived = bau.derive(compute);
    // Several changes, in case a recompute subscribed it more than once
    for (const value of [2, 3, 4]) {
      a.val = value;
      await nextFrame();
    }
    compute.mockClear();

    a.val = 5;
    await nextFrame();
    expect(compute).toHaveBeenCalledTimes(1);
    assert.strictEqual(derived.val, 6);
  });

  it("can set a state, which it does not depend on", async () => {
    const enabled = bau.state(false);
    const count = bau.state(0);
    const compute = vi.fn(() => {
      if (enabled.val) count.val++;
    });
    bau.derive(compute);

    enabled.val = true;
    await nextFrame();
    assert.equal(count.val, 1);
    expect(compute).toHaveBeenCalledTimes(2);
  });

  for (const value of [undefined, null, 0]) {
    it(`returns ${value}`, () => {
      assert.strictEqual(bau.derive(() => value).val, value);
    });
  }

  it("is given its previous value", () => {
    const a = bau.state(1);
    const total = bau.derive((previous = 0) => previous + a.val);
    assert.equal(total.val, 1);
    a.val = 2;
    assert.equal(total.val, 3);
  });

  it("keeps its value when it throws, computes it again on the next change", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const text = bau.state('{"a":1}');
    const parsed = bau.derive(() => JSON.parse(text.val));
    text.val = "{bad";
    assert.equal(parsed.val.a, 1);
    expect(error).toHaveBeenCalledTimes(1);
    text.val = '{"a":2}';
    assert.equal(parsed.val.a, 2);
    error.mockRestore();
  });

  it("tracks the states read on each run", () => {
    const a = bau.state(false);
    const b = bau.state(false);
    const derived = bau.derive(() => (!a.val ? 1 : !b.val ? 2 : 3));
    assert.strictEqual(derived.val, 1);
    a.val = true;
    assert.strictEqual(derived.val, 2);
    b.val = true;
    assert.strictEqual(derived.val, 3);
  });

  // An item read through the proxy of the derived state is replaced, in the
  // array returned, by a proxy of that state: reading it again on the next
  // run must not make the derive depend on itself, or the update loops
  // forever, and the page hangs
  it("does not depend on itself, through the items it returned", async () => {
    const { div, span } = bau.tags;
    const items = [{ name: "one" }, { name: "two" }, { name: "three" }];
    const term = bau.state("");
    let runs = 0;
    const found = bau.derive(() => {
      runs++;
      return term.val == ""
        ? items
        : items.filter(({ name }) => name.includes(term.val));
    });
    const el = mount(div(() => div(found.val.map(({ name }) => span(name)))));
    await nextFrame();

    term.val = "t";
    await nextFrame();
    assert.strictEqual(el.textContent, "twothree");
    assert.strictEqual(runs, 2);

    term.val = "o";
    await nextFrame();
    assert.strictEqual(el.textContent, "onetwo");
    assert.strictEqual(runs, 3);
  });
});
