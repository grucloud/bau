import { describe, it, assert } from "vitest";

import Bau from "../../bau";
import { mount, nextFrame, texts } from "./helpers";

// Records the rows added and removed, like the isKeyed check of
// js-framework-benchmark: a moved row is removed then added
const watch = (el) => {
  const added = [];
  const removed = [];
  const observer = new MutationObserver((records) => {
    for (const { addedNodes, removedNodes } of records) {
      added.push(...addedNodes);
      removed.push(...removedNodes);
    }
  });
  observer.observe(el, { childList: true });
  return async () => {
    await nextFrame();
    const records = observer.takeRecords();
    for (const { addedNodes, removedNodes } of records) {
      added.push(...addedNodes);
      removed.push(...removedNodes);
    }
    observer.disconnect();
    return {
      added,
      removed,
      // The rows added that were not moved: rendered again
      newNodes: added.filter((node) => !removed.includes(node)).length,
    };
  };
};

let nextId = 1;
const rows = (count) =>
  Array.from({ length: count }, () => ({ id: nextId++, label: "row" }));

// The isKeyed checks of js-framework-benchmark, on its table of rows
describe("loop keyed, js-framework-benchmark checks", () => {
  const bau = Bau();
  const { tbody, tr, td } = bau.tags;

  const render = (items) => {
    const state = bau.state(items);
    const el = mount(
      bau.loop(state, tbody(), ({ id, label }) => tr(td(id), td(label)))
    );
    return { state, el };
  };

  it("swap rows moves the two rows, no new row", async () => {
    const { state, el } = render(rows(1000));
    const [row1, row998] = [el.children[1], el.children[998]];
    const done = watch(el);
    // As the benchmark app: the items read through the state
    const data = state.val;
    const tmp = data[1];
    state.val[1] = data[998];
    state.val[998] = tmp;
    const { added, removed, newNodes } = await done();
    assert.isAbove(added.length, 0);
    assert.isAbove(removed.length, 0);
    assert.equal(newNodes, 0);
    assert.equal(added.length, 2, "two moves");
    assert.equal(el.children[1], row998);
    assert.equal(el.children[998], row1);
  });

  it("run replaces all the rows with new ones", async () => {
    const { state, el } = render(rows(1000));
    const done = watch(el);
    state.val = rows(1000);
    const { added, removed } = await done();
    assert.isAtLeast(added.length, 1000);
    assert.isAtLeast(removed.length, 1000);
  });

  it("remove row removes its row", async () => {
    const { state, el } = render(rows(1000));
    const row = el.children[1];
    const done = watch(el);
    state.val.splice(1, 1);
    const { removed } = await done();
    assert.include(removed, row);
  });
});

describe("loop keyed", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;

  const render = (items, options) => {
    const state = bau.state(items);
    const el = mount(
      bau.loop(state, ul(), (item) => li(item.label ?? item), options)
    );
    return { state, el };
  };

  it("sort and reverse move the elements", async () => {
    const { state, el } = render([
      { label: "b" },
      { label: "c" },
      { label: "a" },
    ]);
    const [b, c, a] = el.children;
    state.val.sort((x, y) => x.label.localeCompare(y.label));
    await nextFrame();
    assert.deepEqual([...el.children], [a, b, c]);
    state.val.reverse();
    await nextFrame();
    assert.deepEqual([...el.children], [c, b, a]);
  });

  it("assign keeps the elements of the items still there", async () => {
    const [a, b, c] = [{ label: "a" }, { label: "b" }, { label: "c" }];
    const { state, el } = render([a, b, c]);
    const [elA, , elC] = el.children;
    state.val = [c, { label: "d" }, a];
    await nextFrame();
    assert.deepEqual(texts(el), ["c", "d", "a"]);
    assert.equal(el.children[0], elC);
    assert.equal(el.children[2], elA);
  });

  it("a key function: items re-created with the same key keep their element", async () => {
    const { state, el } = render(
      [
        { id: 1, label: "a" },
        { id: 2, label: "b" },
      ],
      {
        key: (item) => item.id,
      }
    );
    const [elA, elB] = el.children;
    state.val = [
      { id: 2, label: "b" },
      { id: 1, label: "a" },
    ];
    await nextFrame();
    assert.deepEqual([...el.children], [elB, elA]);
  });

  it("primitive items are keyed by value, duplicates included", async () => {
    const { state, el } = render(["a", "b", "b", "c"]);
    const [a, , , c] = el.children;
    state.val = ["c", "b", "a", "b", "b"];
    await nextFrame();
    assert.deepEqual(texts(el), ["c", "b", "a", "b", "b"]);
    assert.equal(el.children[0], c);
    assert.equal(el.children[2], a);
  });

  it("items read through the state keep their key", async () => {
    const { state, el } = render([{ label: "a" }, { label: "b" }]);
    const [elA, elB] = el.children;
    // Reading an item through the state wraps it in a proxy
    const [a, b] = [state.val[0], state.val[1]];
    state.val = [b, a];
    await nextFrame();
    assert.deepEqual([...el.children], [elB, elA]);
  });

  it("a derived array renders again the items whose properties changed", async () => {
    const todos = bau.state([
      { label: "a", done: false },
      { label: "b", done: false },
    ]);
    const shown = bau.derive(() => todos.val.filter(() => true));
    const el = mount(
      bau.loop(shown, ul(), (todo) =>
        li(todo.label + (todo.done ? " done" : ""))
      )
    );
    const second = el.children[1];
    todos.val[0].done = true;
    await nextFrame();
    assert.deepEqual(texts(el), ["a done", "b"]);
    assert.equal(el.children[1], second, "the other item keeps its element");
  });

  it("a nested property change renders its item again", async () => {
    const { state, el } = render([
      { label: "a", tags: ["x"] },
      { label: "b", tags: [] },
    ]);
    const second = el.children[1];
    state.val[0].tags[0] = "y";
    state.val.reverse();
    await nextFrame();
    assert.equal(el.children[0], second);
    assert.equal(el.children[1].textContent, "a");
    assert.notEqual(el.children[1], second);
  });

  it("an empty array, then items again", async () => {
    const { state, el } = render(["a", "b"]);
    state.val = [];
    await nextFrame();
    assert.deepEqual(texts(el), []);
    state.val = ["c"];
    await nextFrame();
    assert.deepEqual(texts(el), ["c"]);
  });
});

// Items set by index, the length unchanged (a swap): only the elements at
// these indexes change, moved between them or rendered
describe("loop, items set by index", () => {
  const bau = Bau();
  const { ul, li } = bau.tags;
  const item = (id) => ({ id });

  const render = (ids) => {
    const state = bau.state(ids.map(item));
    const el = mount(
      bau.loop(state, ul(), ({ id }) => li(id), { key: ({ id }) => id })
    );
    return { state, el, rows: [...el.children] };
  };

  it("swaps adjacent items, keeping their elements", async () => {
    const { state, el, rows } = render([1, 2, 3, 4]);
    const data = state.val;
    const tmp = data[1];
    state.val[1] = data[2];
    state.val[2] = tmp;
    await nextFrame();
    assert.deepEqual(texts(el), ["1", "3", "2", "4"]);
    assert.deepEqual([...el.children], [rows[0], rows[2], rows[1], rows[3]]);
  });

  it("renders a new item set at an index", async () => {
    const { state, el, rows } = render([1, 2, 3]);
    state.val[1] = item(9);
    await nextFrame();
    assert.deepEqual(texts(el), ["1", "9", "3"]);
    assert.equal(el.children[0], rows[0]);
    assert.notEqual(el.children[1], rows[1]);
    assert.equal(el.children[2], rows[2]);
  });

  it("an index set twice shows its last item", async () => {
    const { state, el } = render([1, 2, 3]);
    state.val[0] = item(7);
    state.val[0] = item(8);
    await nextFrame();
    assert.deepEqual(texts(el), ["8", "2", "3"]);
  });

  it("an item set at another index too is shown twice", async () => {
    const { state, el, rows } = render([1, 2, 3]);
    state.val[0] = state.val[2];
    await nextFrame();
    assert.deepEqual(texts(el), ["3", "2", "3"]);
    assert.equal(el.children[2], rows[2]);
  });

  it("rotates three items set by index", async () => {
    const { state, el, rows } = render([1, 2, 3, 4, 5]);
    const data = [...state.val];
    state.val[0] = data[4];
    state.val[2] = data[0];
    state.val[4] = data[2];
    await nextFrame();
    assert.deepEqual(texts(el), ["5", "2", "1", "4", "3"]);
    assert.deepEqual(
      [...el.children],
      [rows[4], rows[1], rows[0], rows[3], rows[2]]
    );
  });

  it("an index past the end grows the list", async () => {
    const { state, el } = render([1, 2]);
    state.val[2] = item(3);
    await nextFrame();
    assert.deepEqual(texts(el), ["1", "2", "3"]);
  });
});
