import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

// A state changed by a render while bau updates the DOM is shown at the
// next frame
describe("state set inside a render", () => {
  const bau = Bau();
  const { p, span } = bau.tags;

  it("updates the elements bound to that state", async () => {
    const a = bau.state(0);
    const b = bau.state(0);
    mount(
      p(
        bau.bind({
          deps: [a],
          render: () => (a) => {
            if (a) b.val = a * 10;
            return span(a);
          },
        })
      )
    );
    const el = mount(p(b));

    a.val = 1;
    await nextFrame();
    await nextFrame();
    assert.equal(b.val, 10);
    assert.equal(el.textContent, "10");

    a.val = 2;
    await nextFrame();
    await nextFrame();
    assert.equal(el.textContent, "20");
  });

  it("a render that corrects its own state shows the corrected value", async () => {
    const count = bau.state(0);
    const el = mount(
      p(
        bau.bind({
          deps: [count],
          render: () => (value) => {
            if (value > 3) count.val = 3;
            return span(value);
          },
        })
      )
    );

    count.val = 5;
    await nextFrame();
    await nextFrame();
    assert.equal(count.val, 3);
    assert.equal(el.textContent, "3");
  });

  it("a state set by a loop item render", async () => {
    const items = bau.state(["a"]);
    const last = bau.state("");
    mount(
      bau.loop(items, p(), (item) => {
        last.val = item;
        return span(item);
      })
    );
    const el = mount(p(last));
    await nextFrame();
    assert.equal(el.textContent, "a");

    items.val.push("b");
    await nextFrame();
    await nextFrame();
    assert.equal(el.textContent, "b");
  });
});
