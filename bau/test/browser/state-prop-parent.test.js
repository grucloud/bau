import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

// A state given as a prop is bound to the element's attribute: its value is
// read without subscribing the reactive function that creates the element.
//
//   div(() => p(button({ disabled: pending }), error.val))
//
// Before, the state was read with .val, so the enclosing function was
// subscribed to it too: each change of pending created the button again, and
// what the old one did, an error set by its click handler, was lost.
//
// Found in a property page: a file input with disabled: isPending was created
// again as the upload started.

describe("a state as a prop", () => {
  const bau = Bau();
  const { div, button } = bau.tags;

  it("does not subscribe the enclosing reactive function", async () => {
    const pending = bau.state(false);
    let renders = 0;
    const el = mount(
      div(() => {
        renders++;
        return button({ disabled: pending }, "Upload");
      })
    );
    const first = el.querySelector("button");

    pending.val = true;
    await nextFrame();
    assert.equal(renders, 1);
    assert.equal(el.querySelector("button"), first);
    assert.equal(first.disabled, true);

    pending.val = false;
    await nextFrame();
    assert.equal(renders, 1);
    assert.equal(first.disabled, false);
  });

  it("does not subscribe a derivation creating the element", async () => {
    const pending = bau.state(false);
    let runs = 0;
    bau.derive(() => {
      runs++;
      return button({ disabled: pending });
    });

    pending.val = true;
    await nextFrame();
    assert.equal(runs, 1);
  });
});
