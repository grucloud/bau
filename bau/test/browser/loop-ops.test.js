import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame, texts } from "./helpers";

// The DOM of a loop follows each array method of its state
describe("loop array methods", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;
  let el;

  const render = (items) => {
    const state = bau.state(items);
    el = mount(bau.loop(state, ul(), (item) => li(item)));
    return state;
  };

  it("pop removes the last item", async () => {
    const state = render(["a", "b", "c"]);
    state.val.pop();
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b"]);
  });

  it("pop on an empty list does nothing", async () => {
    const state = render([]);
    state.val.pop();
    await nextFrame();
    assert.deepEqual(texts(el), []);
  });

  it("shift removes the first item", async () => {
    const state = render(["a", "b", "c"]);
    state.val.shift();
    await nextFrame();
    assert.deepEqual(texts(el), ["b", "c"]);
  });

  it("unshift adds items at the front, in order", async () => {
    const state = render(["c"]);
    state.val.unshift("a", "b");
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "c"]);
  });

  it("splice removes items in the middle", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(1, 2);
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "d"]);
  });

  it("splice without a delete count removes the rest", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(1);
    await nextFrame();
    assert.deepEqual(texts(el), ["a"]);
  });

  it("splice with a negative start counts from the end", async () => {
    const state = render(["a", "b", "c", "d"]);
    state.val.splice(-2, 1);
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "d"]);
  });

  it("splice inserts items in the middle", async () => {
    const state = render(["a", "d"]);
    state.val.splice(1, 0, "b", "c");
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "c", "d"]);
  });

  it("splice inserts items at the end", async () => {
    const state = render(["a"]);
    state.val.splice(1, 0, "b");
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b"]);
  });

  it("splice replaces an item", async () => {
    const state = render(["a", "x", "c"]);
    state.val.splice(1, 1, "b");
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "c"]);
  });

  it("sort redraws the items", async () => {
    const state = render(["c", "a", "b"]);
    state.val.sort();
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "b", "c"]);
  });

  it("reverse redraws the items", async () => {
    const state = render(["a", "b", "c"]);
    state.val.reverse();
    await nextFrame();
    assert.deepEqual(texts(el), ["c", "b", "a"]);
  });

  it("assigning an empty array clears the list", async () => {
    const state = render(["a", "b"]);
    state.val = [];
    await nextFrame();
    assert.deepEqual(texts(el), []);
  });

  it("assigning a shorter array removes the extra items", async () => {
    const state = render(["a", "b", "c"]);
    state.val = ["x"];
    await nextFrame();
    assert.deepEqual(texts(el), ["x"]);
  });

  it("assigning a longer array appends the new items", async () => {
    const state = render(["a"]);
    state.val = ["x", "y", "z"];
    await nextFrame();
    assert.deepEqual(texts(el), ["x", "y", "z"]);
  });

  it("different methods in one frame redraw the array", async () => {
    const state = render(["a", "b"]);
    state.val.push("c");
    state.val.shift();
    state.val.unshift("z");
    await nextFrame();
    assert.deepEqual(texts(el), ["z", "b", "c"]);
  });

  it("several setItem in one frame are applied in order", async () => {
    const state = render(["a", "b", "c"]);
    state.val[0] = "x";
    state.val[2] = "z";
    await nextFrame();
    assert.deepEqual(texts(el), ["x", "b", "z"]);
  });

  it("setItem past the end: the list follows the array, holes included", async () => {
    const state = render(["a"]);
    state.val[3] = "d";
    await nextFrame();
    assert.deepEqual(texts(el), ["a", "", "", "d"]);
  });
});

// Keyed: an element belongs to its item. A changed property of an item
// updates its element in place with bauUpdate, else renders it again; a new
// item gets a new element.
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
    mount(el);
    return state;
  };

  it("a changed property keeps the element", async () => {
    const state = render([{ label: "a" }, { label: "b" }]);
    const first = el.children[0];
    state.val[0].label = "x";
    await nextFrame();
    assert.equal(el.children[0], first);
    assert.deepEqual(texts(el), ["x", "b"]);
  });

  it("a changed property with other changes keeps the element", async () => {
    const state = render([{ label: "a" }, { label: "b" }]);
    const first = el.children[0];
    state.val[0].label = "x";
    state.val.unshift({ label: "z" });
    await nextFrame();
    assert.equal(el.children[1], first);
    assert.deepEqual(texts(el), ["z", "x", "b"]);
  });

  it("a new item gets a new element", async () => {
    const state = render([{ label: "a" }, { label: "b" }]);
    const first = el.children[0];
    state.val[0] = { label: "x" };
    await nextFrame();
    assert.notEqual(el.children[0], first);
    assert.deepEqual(texts(el), ["x", "b"]);
  });
});

// Properties of several items changed in one update: each item is updated
// once, the children walked once in order, whatever the order of the changes
describe("loop, properties of several items", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;
  let el;
  let renders;

  const items = (count) =>
    Array.from({ length: count }, (_, i) => ({ label: `${i}` }));

  const render = (data, { inPlace = false } = {}) => {
    const state = bau.state(data);
    renders = 0;
    el = mount(
      bau.loop(state, ul(), (item) => {
        renders++;
        return li(
          inPlace
            ? {
                bauUpdate: (element, value) => {
                  element.textContent = value.label;
                },
              }
            : {},
          item.label
        );
      })
    );
    renders = 0;
    return state;
  };

  it("renders the changed items again, in any order", async () => {
    const state = render(items(30));
    const before = [...el.children];
    for (const i of [25, 3, 17, 0, 29]) state.val[i].label += "!";
    // The same item twice: rendered once, with its last value
    state.val[3].label += "?";
    await nextFrame();
    assert.equal(renders, 5);
    const changed = [0, 3, 17, 25, 29];
    assert.deepEqual(
      texts(el),
      items(30).map(({ label }, i) =>
        i == 3 ? "3!?" : changed.includes(i) ? `${label}!` : label
      )
    );
    before.forEach((row, i) =>
      changed.includes(i)
        ? assert.notEqual(el.children[i], row)
        : assert.equal(el.children[i], row)
    );
  });

  it("updates the changed items in place with bauUpdate", async () => {
    const state = render(items(30), { inPlace: true });
    const before = [...el.children];
    for (let i = 0; i < 30; i += 10) state.val[i].label += "!";
    await nextFrame();
    assert.equal(renders, 0);
    before.forEach((row, i) => assert.equal(el.children[i], row));
    assert.deepEqual(
      [0, 10, 20].map((i) => el.children[i].textContent),
      ["0!", "10!", "20!"]
    );
  });
});
