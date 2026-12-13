import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { cleanedUp, mount, nextFrame } from "./helpers";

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
    // Never in the document: the first clean up after an update of the DOM
    // keeps it, the next one, on a timer, drops it
    trigger.val = 1;
    await cleanedUp();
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
    await cleanedUp();
    assert.equal(list.children.length, 0);
    assert.equal(selected.bindings.length, 0);
    assert(!bau.stateSet.has(selected), "the state is not held anymore");
  });

  // Rows removed from the document: their bindings are dropped by the first
  // clean up. Another clean up, for the bindings of elements never inserted,
  // runs on a timer: requesting a frame for it would paint once more after
  // the update that removed the rows, a frame measured by the benchmarks.
  it("a removed element loses its bindings without another frame", async () => {
    // Its own bau: no clean up of the other tests pending
    const bau = Bau();
    const { div, p } = bau.tags;
    const selected = bau.state(0);
    const items = bau.state([1, 2, 3]);
    mount(
      bau.loop(items, div(), (id) =>
        p({ class: () => (selected.val == id ? "danger" : "") }, id)
      )
    );
    // An update: its clean up finds the rows in the document
    selected.val = 1;
    await nextFrame();
    await nextFrame();
    // The frames requested from now on: waiting on timers only
    const { requestAnimationFrame } = window;
    let frames = 0;
    window.requestAnimationFrame = (callback) => {
      frames++;
      return requestAnimationFrame(callback);
    };
    try {
      items.val = [];
      // The first clean up, after the next frame, drops the bindings of the
      // rows: they were in the document
      await new Promise((resolve) => setTimeout(resolve, 60));
      assert.equal(selected.bindings.length, 0);
      await new Promise((resolve) => setTimeout(resolve, 240));
    } finally {
      window.requestAnimationFrame = requestAnimationFrame;
    }
    // One frame: for the first clean up
    assert.equal(frames, 1);
  });

  // The bindings of a state are compacted in place: a binding dropped before
  // one kept moves the kept one up. Not left to the order the other tests
  // happen to leave, which made the coverage flaky.
  it("a binding kept after a dropped one moves up", async () => {
    // Its own bau: no clean up of the other tests pending
    const bau = Bau();
    const { p } = bau.tags;
    const count = bau.state(0);
    const removed = mount(p(() => `removed ${count.val}`));
    const kept = mount(p(() => `kept ${count.val}`));
    // An update: its clean up finds both in the document
    count.val = 1;
    await cleanedUp();
    assert.equal(count.bindings.length, 2);
    // The first binding's element removed: the next clean up drops it
    removed.remove();
    count.val = 2;
    await cleanedUp();
    assert.equal(count.bindings.length, 1);
    // The binding kept, first now, still updates its element
    count.val = 3;
    await nextFrame();
    assert.equal(kept.textContent, "kept 3");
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
