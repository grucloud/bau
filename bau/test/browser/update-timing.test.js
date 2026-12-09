import { describe, it, assert, beforeEach } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

// The DOM is updated in a microtask: after the code that changed the states,
// before the next frame
describe("update timing", () => {
  // A bau instance per test: no update of a test runs in another one
  let bau, p, span;
  beforeEach(() => {
    bau = Bau();
    ({ p, span } = bau.tags);
  });
  const microtask = () => Promise.resolve();

  it("the DOM is updated before the next frame", async () => {
    const count = bau.state(0);
    const el = mount(p(count));
    count.val = 1;
    assert.equal(el.textContent, "0", "not during the code changing it");
    await microtask();
    assert.equal(el.textContent, "1");
  });

  it("the changes made together render once", async () => {
    const a = bau.state(0);
    const b = bau.state(0);
    let renders = 0;
    const el = mount(
      p(() => {
        renders++;
        return span(a.val + b.val);
      })
    );
    a.val = 1;
    b.val = 2;
    a.val = 3;
    await microtask();
    assert.equal(el.textContent, "5");
    assert.equal(renders, 2, "the first render and one update");
  });

  it("a render changing its own state each time does not block the page", async () => {
    const count = bau.state(0);
    let running = true;
    const el = mount(
      p(
        bau.bind({
          deps: [count],
          render: () => (value) => {
            if (value && running) count.val = value + 1;
            return span(value);
          },
        })
      )
    );
    count.val = 1;
    await nextFrame();
    await nextFrame();
    // Once a frame, not in a loop of microtasks
    assert.isBelow(count.val, 10);
    assert.equal(el.textContent, String(count.val - 1));
    running = false;
  });

  it("an element out of the document during several updates of a frame keeps its bindings", async () => {
    const count = bau.state(0);
    const other = bau.state(0);
    const el = mount(p(count));
    mount(p(other));
    el.remove();
    // Two updates in the same frame, each one asks for a clean up
    other.val = 1;
    await microtask();
    other.val = 2;
    await microtask();
    await nextFrame();
    // Back in the document after the clean up of that frame
    document.body.append(el);
    count.val = 3;
    await microtask();
    assert.equal(el.textContent, "3");
  });
});
