import { describe, it, assert, expect, vi } from "vitest";

import Bau from "../bau";
import { nextFrame } from "./frame";

describe("children", () => {
  const bau = Bau();
  const { div, span } = bau.tags;

  it("nested arrays of children are flattened", () => {
    const el = div(["a", ["b", span("c")]], "d");
    assert.equal(el.outerHTML, "<div>ab<span>c</span>d</div>");
  });

  it("null and undefined children are skipped", () => {
    const el = div("a", null, undefined, "b");
    assert.equal(el.outerHTML, "<div>ab</div>");
  });

  it("a state rendering null or false is a hidden span", async () => {
    const value = bau.state(null);
    const el = div(value);
    assert.equal(el.innerHTML, '<span style="display: none;"></span>');
    document.body.append(el);
    value.val = "shown";
    await nextFrame();
    assert.equal(el.innerHTML, "shown");
    value.val = false;
    await nextFrame();
    assert.equal(el.innerHTML, '<span style="display: none;"></span>');
    el.remove();
  });

  it("a function child can render a list that grows and shrinks", async () => {
    const items = bau.state(["a"]);
    const el = div("[", () => items.val.map((item) => span(item)), "]");
    document.body.append(el);
    const html = () => el.innerHTML;
    assert.equal(html(), "[<span>a</span>]");

    items.val = ["a", "b", "c"];
    await nextFrame();
    assert.equal(html(), "[<span>a</span><span>b</span><span>c</span>]");

    items.val = ["x"];
    await nextFrame();
    assert.equal(html(), "[<span>x</span>]");
    el.remove();
  });

  it("an error thrown while rendering is logged", () => {
    const error = new Error("boom");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const el = div(() => {
      throw error;
    });
    expect(consoleError).toHaveBeenCalledWith(error);
    assert(el instanceof HTMLElement);
    consoleError.mockRestore();
  });

  it("bind passes the value of non state deps as is", () => {
    const name = bau.state("bau");
    const el = div(
      bau.bind({
        deps: [name, "!"],
        render: () => (name, suffix) => span(name + suffix),
      })
    );
    assert.equal(el.innerHTML, "<span>bau!</span>");
  });
});
