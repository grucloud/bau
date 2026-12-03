import { describe, it, assert } from "vitest";

import Bau from "../bau";
import { mount, nextFrame } from "./helpers";

// An element created before it is in the document, then inserted by the
// render of a state, keeps its bindings.
//
// bau cleans up the bindings of the elements not in the document, in a
// frame after it updated the DOM. An element created between two frames,
// like a page created by a router and put in its layout by a state, is not
// in the document yet when that clean up runs: it is inserted by the
// update of the same frame. Its bindings were dropped, and the element
// never updated again: bau-ui's Lazy stayed on its spinner.
//
// A binding is now dropped when its element is still not in the document at
// the next clean up. Likewise, bauMounted and autofocus wait a frame more
// for such an element.

describe("an element inserted later", () => {
  const bau = Bau();
  const { div, p } = bau.tags;

  it("keeps its bindings", async () => {
    // Shows the page: like the main of a layout
    const page = bau.state();
    const main = div(() => page.val ?? "");
    mount(main);
    // An update of the DOM: its clean up runs at the next frame
    page.val = p("home");
    await nextFrame();

    // Between two frames: the router creates the page, like Lazy, and
    // gives it to the layout
    const loaded = bau.state(false);
    const error = bau.state("");
    const lazy = div(() => error.val || (loaded.val ? "the page" : "loading"));
    page.val = lazy;
    await nextFrame();
    assert(lazy.isConnected);

    // The module is loaded
    loaded.val = true;
    await nextFrame();
    assert.equal(lazy.textContent, "the page");
  });

  it("an element never inserted loses its bindings", async () => {
    const trigger = bau.state(0);
    const el = p(() => trigger.val);
    mount(el);
    const text = bau.state("a");
    div(() => text.val);
    assert.equal(text.bindings.length, 1);
    // Two clean ups: one per update of the DOM
    for (let i = 1; i <= 3; i++) {
      trigger.val = i;
      await nextFrame();
      await nextFrame();
    }
    assert.equal(text.bindings.length, 0);
  });

  // A list cleared, then nothing else changes: the clean up that finds the
  // rows out of the document must not be the last one, or their bindings,
  // and the rows they hold, are never released.
  it("an element removed loses its bindings without other updates", async () => {
    const selected = bau.state(0);
    const items = bau.state([1, 2, 3]);
    const list = mount(
      bau.loop(items, div(), (id) =>
        p({ class: () => (selected.val == id ? "danger" : "") }, id)
      )
    );
    await nextFrame();
    assert.equal(selected.bindings.length, 3);

    items.val = [];
    await nextFrame();
    await nextFrame();
    await nextFrame();
    assert.equal(list.children.length, 0);
    assert.equal(selected.bindings.length, 0);
    assert(!bau.stateSet.has(selected), "the state is not held anymore");
  });

  it("is mounted and focused", async () => {
    const page = bau.state();
    const main = div(() => page.val ?? "");
    mount(main);
    page.val = p("home");
    await nextFrame();

    let mounted = false;
    const view = div(
      { bauMounted: () => (mounted = true) },
      bau.tags.input({ autofocus: true })
    );
    page.val = view;
    await nextFrame();
    await nextFrame();
    assert(mounted, "bauMounted is called");
    assert.equal(document.activeElement, view.querySelector("input"));
  });
});
