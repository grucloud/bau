import { describe, it, assert, expect, vi } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame } from "./helpers";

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

  it("appends all nodes from a state child with an initial array", async () => {
    const value = bau.state([span("a"), span("b")]);
    const el = mount(div(value));
    assert.equal(el.innerHTML, "<span>a</span><span>b</span>");

    value.val = "text";
    await nextFrame();
    assert.equal(el.innerHTML, "text");
  });

  it("a state rendering null or false is a hidden span", async () => {
    const value = bau.state(null);
    const el = div(value);
    assert.equal(el.innerHTML, '<span style="display: none;"></span>');
    mount(el);
    value.val = "shown";
    await nextFrame();
    assert.equal(el.innerHTML, "shown");
    value.val = false;
    await nextFrame();
    assert.equal(el.innerHTML, '<span style="display: none;"></span>');
  });

  it("a function child can render a list that grows and shrinks", async () => {
    const items = bau.state(["a"]);
    const el = div("[", () => items.val.map((item) => span(item)), "]");
    mount(el);
    const html = () => el.innerHTML;
    assert.equal(html(), "[<span>a</span>]");

    items.val = ["a", "b", "c"];
    await nextFrame();
    assert.equal(html(), "[<span>a</span><span>b</span><span>c</span>]");

    items.val = ["d", "e", "f", "g"];
    await nextFrame();
    assert.equal(
      html(),
      "[<span>d</span><span>e</span><span>f</span><span>g</span>]"
    );

    items.val = ["x"];
    await nextFrame();
    assert.equal(html(), "[<span>x</span>]");
  });

  it("a function child can render nested arrays, like a fragment per item", async () => {
    const { dl, dt, dd } = bau.tags;
    const items = bau.state([{ term: "a", description: "1" }]);
    const el = mount(
      dl(() => items.val.map(({ term, description }) => [dt(term), dd(description)]))
    );
    assert.equal(el.innerHTML, "<dt>a</dt><dd>1</dd>");

    items.val.push({ term: "b", description: "2" });
    await nextFrame();
    assert.equal(el.innerHTML, "<dt>a</dt><dd>1</dd><dt>b</dt><dd>2</dd>");

    items.val.shift();
    await nextFrame();
    assert.equal(el.innerHTML, "<dt>b</dt><dd>2</dd>");

    // Any depth, with text
    items.val = [];
    const deep = mount(div(() => [[span("1"), [span("2")]], items.val.length]));
    assert.equal(deep.innerHTML, "<span>1</span><span>2</span>0");
  });

  it("a render can reuse its elements in another order", async () => {
    const kept = span("kept");
    const first = bau.state(true);
    const el = mount(
      div("[", () => (first.val ? [kept, span("x")] : [span("y"), kept]), "]")
    );
    assert.equal(el.innerHTML, "[<span>kept</span><span>x</span>]");

    first.val = false;
    await nextFrame();
    assert.equal(el.innerHTML, "[<span>y</span><span>kept</span>]");

    first.val = true;
    await nextFrame();
    assert.equal(el.innerHTML, "[<span>kept</span><span>x</span>]");
  });

  it("a render can reuse its single element in a list", async () => {
    const kept = span("kept");
    const many = bau.state(false);
    const el = mount(
      div("[", () => (many.val ? [span("y"), kept, span("z")] : kept), "]")
    );
    many.val = true;
    await nextFrame();
    assert.equal(
      el.innerHTML,
      "[<span>y</span><span>kept</span><span>z</span>]"
    );

    many.val = false;
    await nextFrame();
    assert.equal(el.innerHTML, "[<span>kept</span>]");
  });

  it("a render can return the same element", async () => {
    const kept = span("kept");
    const count = bau.state(0);
    const el = mount(div(() => (count.val, kept)));
    count.val = 1;
    await nextFrame();
    assert.equal(el.innerHTML, "<span>kept</span>");
  });

  it("an error thrown while rendering is logged", () => {
    const error = new Error("boom");
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const el = div(() => {
      throw error;
    });
    expect(consoleError).toHaveBeenCalledWith(error);
    assert(el instanceof HTMLElement);
    consoleError.mockRestore();
  });

  it("an error thrown while updating is logged, the element is kept", async () => {
    const error = new Error("boom");
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const count = bau.state(0);
    const el = mount(
      div(() => {
        if (count.val == 1) throw error;
        return span(count.val);
      })
    );
    count.val = 1;
    await nextFrame();
    expect(consoleError).toHaveBeenCalledWith(error);
    assert.equal(el.innerHTML, "<span>0</span>");

    count.val = 2;
    await nextFrame();
    assert.equal(el.innerHTML, "<span>2</span>");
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

  it("a reactive text child updates its text node in place", async () => {
    const text = bau.state("a");
    const el = mount(div(() => text.val));
    const node = el.firstChild;
    text.val = "b";
    await nextFrame();
    assert.equal(el.firstChild, node);
    assert.equal(el.textContent, "b");
  });
});
