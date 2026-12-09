import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

describe("counter", () => {
  const bau = Bau();
  const { div, span, button } = bau.tags;

  const Counter = () => {
    const count = bau.state(0);
    return div(
      span(count),
      button({ onclick: () => count.val++ }, "+")
    );
  };

  it("increments on each click", async () => {
    const el = mount(Counter());
    const value = el.querySelector("span");
    assert.equal(value.textContent, "0");

    el.querySelector("button").click();
    await nextFrame();
    assert.equal(value.textContent, "1");

    el.querySelector("button").click();
    el.querySelector("button").click();
    await nextFrame();
    assert.equal(value.textContent, "3");
  });
});
