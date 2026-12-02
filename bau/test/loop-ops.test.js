import { describe, it, assert, afterEach } from "vitest";

import Bau from "../bau";
import { nextFrame } from "./frame";

// The DOM of a loop follows each array method of its state
describe("loop array methods", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;
  let el;

  const render = (items, renderItem = (item) => li(item)) => {
    const state = bau.state(items);
    el = bau.loop(state, ul(), renderItem);
    document.body.appendChild(el);
    return state;
  };
  const texts = () => [...el.children].map((child) => child.textContent);

  afterEach(() => el.remove());

  it("pop removes the last item", async () => {
    const state = render(["a", "b", "c"]);
    state.val.pop();
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b"]);
  });

  it("pop on an empty list does nothing", async () => {
    const state = render([]);
    state.val.pop();
    await nextFrame();
    assert.deepEqual(texts(), []);
  });

  it("shift removes the first item", async () => {
    const state = render(["a", "b", "c"]);
    state.val.shift();
    await nextFrame();
    assert.deepEqual(texts(), ["b", "c"]);
  });

  it("unshift adds items at the front, in order", async () => {
    const state = render(["c"]);
    state.val.unshift("a", "b");
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "c"]);
  });

  it("push passes the index of the new items", async () => {
    const state = render(["a"], (item, index) => li(`${index}:${item}`));
    state.val.push("b", "c");
    await nextFrame();
    assert.deepEqual(texts(), ["0:a", "1:b", "2:c"]);
  });

  it("splice removes items in the middle", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(1, 2);
    await nextFrame();
    assert.deepEqual(texts(), ["a", "d"]);
  });

  it("splice without a delete count removes the rest", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(1);
    await nextFrame();
    assert.deepEqual(texts(), ["a"]);
  });

  it("splice with a negative start counts from the end", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(-2, 1);
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "d"]);
  });

  it("splice with a negative start inserts items", async () => {
    const state = render(["a", "d"]);
    state.val.splice(-1, 0, "b", "c");
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "c", "d"]);
  });

  it("splice inserts items in the middle", async () => {
    const state = render(["a", "d"]);
    state.val.splice(1, 0, "b", "c");
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "c", "d"]);
  });

  it("splice inserts items at the end", async () => {
    const state = render(["a"]);
    state.val.splice(1, 0, "b");
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b"]);
  });

  it("splice replaces an item", async () => {
    const state = render(["a", "x", "c"]);
    state.val.splice(1, 1, "b");
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "c"]);
  });

  it("sort redraws the items", async () => {
    const state = render(["c", "a", "b"]);
    state.val.sort();
    await nextFrame();
    assert.deepEqual(texts(), ["a", "b", "c"]);
  });

  it("reverse redraws the items", async () => {
    const state = render(["a", "b", "c"]);
    state.val.reverse();
    await nextFrame();
    assert.deepEqual(texts(), ["c", "b", "a"]);
  });

  it("assigning an empty array clears the list", async () => {
    const state = render(["a", "b"]);
    state.val = [];
    await nextFrame();
    assert.deepEqual(texts(), []);
  });

  it("assigning a shorter array removes the extra items", async () => {
    const state = render(["a", "b", "c"]);
    state.val = ["x"];
    await nextFrame();
    assert.deepEqual(texts(), ["x"]);
  });

  it("assigning a longer array appends the new items", async () => {
    const state = render(["a"]);
    state.val = ["x", "y", "z"];
    await nextFrame();
    assert.deepEqual(texts(), ["x", "y", "z"]);
  });

  it("different methods in one frame redraw from the current array", async () => {
    const state = render(["a", "b"]);
    state.val.push("c");
    state.val.shift();
    state.val.unshift("z");
    await nextFrame();
    assert.deepEqual(texts(), ["z", "b", "c"]);
  });

  it("several setItem in one frame are applied in order", async () => {
    const state = render(["a", "b", "c"]);
    state.val[0] = "x";
    state.val[2] = "z";
    await nextFrame();
    assert.deepEqual(texts(), ["x", "b", "z"]);
  });

  it("setItem past the rendered items does nothing", async () => {
    const state = render(["a"]);
    state.val[5] = "f";
    await nextFrame();
    assert.deepEqual(texts(), ["a"]);
  });
});

// An item with bauUpdate is updated in place instead of being replaced
describe("loop bauUpdate", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;
  let el;

  const render = (items) => {
    const state = bau.state(items);
    el = bau.loop(state, ul(), (item) =>
      li(
        {
          bauUpdate: (element, value) => {
            element.textContent = value.label;
          },
        },
        item.label
      )
    );
    document.body.appendChild(el);
    return state;
  };

  afterEach(() => el.remove());

  it("setItem keeps the element", async () => {
    const state = render([{ label: "a" }, { label: "b" }]);
    const first = el.children[0];
    state.val[0] = { label: "x" };
    await nextFrame();
    assert.equal(el.children[0], first);
    assert.equal(first.textContent, "x");
  });

  it("assign keeps the elements", async () => {
    const state = render([{ label: "a" }, { label: "b" }]);
    const [first, second] = el.children;
    state.val = [{ label: "x" }, { label: "y" }];
    await nextFrame();
    assert.equal(el.children[0], first);
    assert.equal(el.children[1], second);
    assert.deepEqual(
      [...el.children].map((child) => child.textContent),
      ["x", "y"]
    );
  });
});
