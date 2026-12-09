import { describe, it, vi, expect, assert } from "vitest";

import Bau, { toPropsAndChildren } from "../../bau";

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

describe("props and children", () => {
  const bau = Bau();
  const { div } = bau.tags;

  it("toPropsAndChildren: a plain object first is the props", () => {
    const props = { id: "a" };
    assert.deepEqual(toPropsAndChildren([props, "x", "y"]), [props, ["x", "y"]]);
  });

  it("toPropsAndChildren: without props, all are children", () => {
    const state = bau.state(1);
    assert.deepEqual(toPropsAndChildren(["x", "y"]), [{}, ["x", "y"]]);
    // A state is a child, not props
    const [props, children] = toPropsAndChildren([state, "y"]);
    assert.deepEqual(props, {});
    assert.equal(children[0], state);
  });

  it("only the own props are set, not the inherited ones", () => {
    const props = Object.create({ title: "inherited" });
    props.id = "own";
    assert.equal(div(props).outerHTML, '<div id="own"></div>');
  });

  // A function of another frame: its prototype is the Function.prototype of
  // that frame
  it("a function of another frame is a reactive child", () => {
    const frame = document.createElement("iframe");
    document.body.append(frame);
    try {
      const fromFrame = new frame.contentWindow.Function("return 'from a frame'");
      assert.equal(div(fromFrame).outerHTML, "<div>from a frame</div>");
    } finally {
      frame.remove();
    }
  });
});
