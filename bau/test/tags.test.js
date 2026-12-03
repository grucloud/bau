import { describe, it, vi, expect, assert } from "vitest";

import Bau from "../bau";

describe("tags", () => {
  const bau = Bau();
  const { div, p, button } = bau.tags;

  it("children are appended in order", () => {
    const el = div("hello", " ", "world");
    assert.equal(el.outerHTML, "<div>hello world</div>");
  });

  it("numbers are rendered as text", () => {
    assert.equal(p(0, 1).outerHTML, "<p>01</p>");
  });

  it("props then children", () => {
    const el = p({ style: "border: 1px solid" }, "hello");
    assert.equal(el.outerHTML, '<p style="border: 1px solid;">hello</p>');
  });

  it("class as a list, nested lists included", () => {
    const el = div({ class: ["a", ["b", "", ["c"]], undefined, "d"] });
    assert.equal(el.outerHTML, '<div class="a b c d"></div>');
  });

  it("an on* prop is an event handler", () => {
    const onclick = vi.fn();
    const el = button({ onclick }, "Click");
    el.click();
    expect(onclick).toHaveBeenCalledTimes(1);
  });
});
