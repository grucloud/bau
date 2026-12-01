import { describe, it, assert } from "vitest";

import Bau from "../bau";
import { nextFrame } from "./frame";

// A binding created after a change of its state already shows it: the change
// is not applied to it again in the next frame.
//
// Found in examples/gccd: bau-ui's stepper pushes its first step to a state
// array, then renders it with bau.loop. The loop showed the step twice: the
// push was applied to the list that already had it.

describe("a state changed before its binding is created", () => {
  const bau = Bau();
  const { ul, li, p } = bau.tags;

  it("a loop does not apply a push made before it", async () => {
    const items = bau.state([]);
    items.val.push("a");
    const list = bau.loop(items, ul(), (item) => li(item));
    document.body.appendChild(list);
    assert.equal(list.textContent, "a");
    await nextFrame();
    assert.equal(list.textContent, "a");

    items.val.push("b");
    await nextFrame();
    assert.equal(list.textContent, "ab");
    list.remove();
  });

  it("a reactive child shows the latest value", async () => {
    const text = bau.state("a");
    text.val = "b";
    const el = p(() => text.val);
    document.body.appendChild(el);
    await nextFrame();
    assert.equal(el.textContent, "b");
    text.val = "c";
    await nextFrame();
    assert.equal(el.textContent, "c");
    el.remove();
  });
});
