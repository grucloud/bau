import { describe, it, assert, vi, expect } from "vitest";

import Bau from "../bau";
import { nextFrame } from "./frame";

// A reactive function (a child or a prop given as a function) is subscribed
// to the states it reads on every run, not only the first one. A state read
// behind a condition that is false on the first run is tracked once the
// condition becomes true:
//
//   p(() => (show.val ? text.val : ""))
//
// first run: show is false, text is not read -> deps = [show]
// show.val = true  -> re-rendered, text is read and added -> [show, text]
// text.val = "b"   -> re-rendered, the element shows "b"
//
// Like bau.derive, states are never unsubscribed: once show is false again,
// a change of text still re-renders the element, with the same result.
//
// Found in examples/gamer-sign-up-form: before, an error message shown once
// the field was checked did not update while typing.

describe("conditional dependencies", () => {
  const bau = Bau();
  const { p } = bau.tags;

  const createStates = () => ({
    show: bau.state(false),
    text: bau.state("a"),
  });

  const attach = (el) => {
    // Bindings of elements not in the document are cleaned up
    document.body.appendChild(el);
    return el;
  };

  it("a child function tracks a state read on a later run", async () => {
    const { show, text } = createStates();
    const el = attach(p(() => (show.val ? text.val : "")));
    assert.equal(el.textContent, "");

    show.val = true;
    await nextFrame();
    assert.equal(el.textContent, "a");

    text.val = "b";
    await nextFrame();
    assert.equal(el.textContent, "b");
    el.remove();
  });

  it("a prop function tracks a state read on a later run", async () => {
    const { show, text } = createStates();
    const el = attach(p({ title: () => (show.val ? text.val : "") }));
    assert.equal(el.title, "");

    show.val = true;
    await nextFrame();
    assert.equal(el.title, "a");

    text.val = "b";
    await nextFrame();
    assert.equal(el.title, "b");
    el.remove();
  });

  it("reading every state up front", async () => {
    const { show, text } = createStates();
    const el = attach(
      p(() => {
        const value = text.val;
        return show.val ? value : "";
      })
    );
    show.val = true;
    await nextFrame();
    assert.equal(el.textContent, "a");

    text.val = "b";
    await nextFrame();
    assert.equal(el.textContent, "b");
    el.remove();
  });

  it("bau.derive tracks the states read on every run", async () => {
    const { show, text } = createStates();
    const value = bau.derive(() => (show.val ? text.val : ""));
    const el = attach(p(value));
    assert.equal(el.textContent, "");

    show.val = true;
    await nextFrame();
    assert.equal(el.textContent, "a");

    text.val = "b";
    await nextFrame();
    assert.equal(value.val, "b");
    assert.equal(el.textContent, "b");
    el.remove();
  });
  it("subscribes a binding to a state once", async () => {
    const { show, text } = createStates();
    const render = vi.fn();
    const el = attach(
      p(() => {
        render();
        return show.val ? text.val : "";
      })
    );
    expect(render).toHaveBeenCalledTimes(1);
    // Read text on many runs: still one subscription
    for (const value of [true, false, true]) {
      show.val = value;
      await nextFrame();
    }
    expect(render).toHaveBeenCalledTimes(4);
    assert.equal(text.bindings.length, 1);
    assert.equal(show.bindings.length, 1);

    // One change, one render
    text.val = "b";
    await nextFrame();
    expect(render).toHaveBeenCalledTimes(5);
    assert.equal(el.textContent, "b");

    // Still subscribed to text when it is not read anymore: same result
    show.val = false;
    await nextFrame();
    text.val = "c";
    await nextFrame();
    expect(render).toHaveBeenCalledTimes(7);
    assert.equal(el.textContent, "");
    el.remove();
  });
});
