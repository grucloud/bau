import { vi, describe, it, assert, expect } from "vitest";

const sleep = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

import Bau from "../bau";

describe("derive", async () => {
  const bau = Bau();
  const { p } = bau.tags;
  it("basic", async () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    assert.equal(a.val, 1);
    assert.equal(b.val, 2);
    a.val++;
    assert.equal(a.val, 2);
    assert.equal(b.val, 3);
  });
  it("basic with dom", async () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    assert.equal(a.val, 1);
    assert.equal(b.val, 2);
    const el = p(p(a), p(b));
    // Bindings of elements not in the document are cleaned up on the next
    // animation frame, so the element must be attached to receive updates.
    document.body.appendChild(el);
    assert.equal(el.outerHTML, "<p><p>1</p><p>2</p></p>");
    a.val++;
    await sleep();
    assert.equal(a.val, 2);
    assert.equal(b.val, 3);
    assert.equal(el.outerHTML, "<p><p>2</p><p>3</p></p>");
    document.body.removeChild(el);
  });
  it("derive cascade", async () => {
    const a = bau.state(2);
    const spyb = vi.fn();
    const b = bau.derive(() => {
      spyb();
      return Math.pow(a.val, 2);
    });
    const spyc = vi.fn();
    const c = bau.derive(() => {
      spyc();
      return Math.pow(b.val, 2);
    });
    assert.equal(a.val, 2);
    assert.equal(b.val, 4);
    assert.equal(c.val, 16);

    expect(spyb).toHaveBeenCalledTimes(1);
    expect(spyc).toHaveBeenCalledTimes(1);

    a.val = 3;
    assert.equal(a.val, 3);
    assert.equal(b.val, 3 * 3);
    assert.equal(c.val, 9 * 9);
    expect(spyb).toHaveBeenCalledTimes(2);
    expect(spyc).toHaveBeenCalledTimes(2);
  });

  it("derive once", async () => {
    const a = bau.state(1);
    const b = bau.state(1);
    const spys = vi.fn();
    const s = bau.derive(() => {
      spys();
      return a.val + b.val;
    });

    expect(spys).toHaveBeenCalledTimes(1);

    ++a.val;
    ++b.val;
    assert.equal(a.val, 2);
    assert.equal(b.val, 2);
    assert.equal(s.val, 4);
    expect(spys).toHaveBeenCalledTimes(2);
  });
  it("derive of derive", async () => {
    const a = bau.state(1);
    const b = bau.derive(() => a.val + 1);
    const spys = vi.fn();
    const sum = bau.derive(() => {
      spys();
      return a.val + b.val;
    });

    expect(spys).toHaveBeenCalledTimes(1);

    ++a.val;
    assert.equal(a.val, 2);
    assert.equal(b.val, 3);
    assert.equal(sum.val, 5);
    expect(spys).toHaveBeenCalledTimes(2);
  });

  it("set and get", async () => {
    const a = bau.state(false);
    const b = bau.state(0);
    const spys = vi.fn();

    bau.derive(() => {
      spys();
      if (a.val) {
        b.val++;
      }
    });

    expect(spys).toHaveBeenCalledTimes(1);

    a.val = true;
    await sleep();
    assert.equal(b.val, 1);
    expect(spys).toHaveBeenCalledTimes(2);
  });

  it("returns undefined", () => {
    const derived = bau.derive(() => undefined);
    assert.strictEqual(derived.val, undefined);
  });

  it("returns 0", () => {
    const derived = bau.derive(() => 0);
    assert.strictEqual(derived.val, 0);
  });

  it("returns null", () => {
    const derived = bau.derive(() => null);
    assert.strictEqual(derived.val, null);
  });


  it("updates incrementally", () => {
    const a = bau.state(false);
    const b = bau.state(false);
    const derived = bau.derive(() => {
      if (!a.val) return 1;
      if (!b.val) return 2;
      return 3;
    });

    assert.strictEqual(derived.val, 1);
    a.val = true;
    assert.strictEqual(derived.val, 2);
    b.val = true;
    assert.strictEqual(derived.val, 3);
  });

  it("updates when first null", () => {
    const a = bau.state(false);
    const b = bau.state(false);
    const derived = bau.derive(() => {
      if (!a.val) return null;
      if (!b.val) return null;
      return true;
    });

    assert.strictEqual(derived.val, null);
    a.val = true;
    b.val = true;
    assert.strictEqual(derived.val, true);
  });

  it("does not call derive when non-dependencies change", () => {
    const a = bau.state(0);
    const b = bau.state(0);
    let called = 0;
    const derived = bau.derive(() => {
      ++called;
      return a.val;
    });
    assert.strictEqual(derived.val, 0);
    assert.strictEqual(derived.val, 0);
    assert.strictEqual(called, 1);
    ++a.val;
    assert.strictEqual(derived.val, 1);
    assert.strictEqual(derived.val, 1);
    assert.strictEqual(called, 2);
    ++b.val;
    assert.strictEqual(derived.val, 1);
    assert.strictEqual(called, 2);
  });

  it("does not recompute more than once per update", async () => {
    const a = bau.state(0);
    let called = 0;
    const d = bau.derive(() => {
      called++;
      return a.val + 1;
    });
    // Initial compute
    assert.strictEqual(d.val, 1);
    assert.strictEqual(called, 1);
    // Drive several recomputations to simulate potential duplicate subscriptions
    a.val = 2; await sleep();
    a.val = 3; await sleep();
    a.val = 4; await sleep();
    const before = called;
    // A single update should trigger exactly one recompute
    a.val = 5; await sleep();
    assert.strictEqual(called - before, 1);
    assert.strictEqual(d.val, 6);
  });
});
