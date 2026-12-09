import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { test } from "vitest";
import { Window } from "happy-dom";
import Bau from "../../bau.js";
import { buildData } from "../../../examples/benchmark/frameworks/common/data.js";

const ordinaryRows = (bau, remove) => {
  const { a, span, td, tr } = bau.tags;
  const selectedId = bau.state(0);
  const select = (id) => (event) => {
    event.preventDefault();
    selectedId.val = id;
  };
  const renderRow = ({ id, label }) =>
    tr(
      { class: () => (selectedId.val === id ? "danger" : "") },
      td({ class: "col-md-1" }, id),
      td({ class: "col-md-4" }, a({ onclick: select(id) }, label)),
      td(
        { class: "col-md-1" },
        a(
          {
            onclick: (event) => {
              event.preventDefault();
              remove(id);
            },
          },
          span({ class: "glyphicon glyphicon-remove", "aria-hidden": true })
        )
      ),
      td({ class: "col-md-6" })
    );
  const resetSelection = () => {
    selectedId.val = 0;
  };
  return { renderRow, resetSelection };
};

const templatedRows = (bau, remove) => {
  const { tags, template } = bau;
  const { a, span, td, tr } = tags;
  let currentSelection;
  const select = (selected) => (event) => {
    event.preventDefault();
    if (selected === currentSelection) return;
    if (currentSelection) currentSelection.val = "";
    currentSelection = selected;
    selected.val = "danger";
  };
  const RowTemplate = template(({ text, prop }) =>
    tr(
      { class: prop(({ selected }) => selected) },
      td(
        { class: "col-md-1" },
        text(({ id }) => id)
      ),
      td(
        { class: "col-md-4" },
        a(
          { onclick: prop(({ selected }) => select(selected)) },
          text(({ label }) => label)
        )
      ),
      td(
        { class: "col-md-1" },
        a(
          {
            onclick: prop(({ id }) => (event) => {
              event.preventDefault();
              remove(id);
            }),
          },
          span({ class: "glyphicon glyphicon-remove", "aria-hidden": true })
        )
      ),
      td({ class: "col-md-6" })
    )
  );
  const renderRow = ({ id, label }) => {
    const selected = bau.state("");
    return RowTemplate({ id, label, selected });
  };
  return { renderRow };
};

const makeTable = (t, templateFactory) => {
  const window = new Window();
  t.onTestFinished(() => window.happyDOM.close());

  const bau = Bau({ window, templateFactory });
  const { table, tbody } = bau.tags;
  const rows = bau.state([]);
  const remove = (id) => {
    const index = rows.val.findIndex((row) => row.id === id);
    if (index !== -1) rows.val.splice(index, 1);
  };
  const { renderRow, resetSelection } = templateFactory
    ? templatedRows(bau, remove)
    : ordinaryRows(bau, remove);
  const body = bau.loop(rows, tbody(), renderRow, { key: ({ id }) => id });
  window.document.body.appendChild(table(body));

  const wrapLabels = (data) =>
    data.map(({ id, label }) => ({ id, label: bau.state(label) }));
  const create = (data) => {
    rows.val = wrapLabels(data);
    resetSelection?.();
  };
  const append = (data) => rows.val.push(...wrapLabels(data));
  const update = () => {
    const data = rows.val;
    for (let i = 0; i < data.length; i += 10) data[i].label.val += " !!!";
  };
  const swap = () => {
    const data = rows.val;
    const second = data[1];
    data[1] = data[998];
    data[998] = second;
  };
  const clear = () => {
    rows.val = [];
    resetSelection?.();
  };
  return { body, create, append, update, swap, remove, clear };
};

// Bau flushes DOM updates in a microtask. Stop timing before assertions
// and before work scheduled for a later frame.
const measure = async (run) => {
  const start = performance.now();
  run();
  await Promise.resolve();
  console.log(`${(performance.now() - start).toFixed(2)} ms`);
};

export const runCpuTests = (templateFactory) => {
  const tableWithRows = async (t) => {
    const table = makeTable(t, templateFactory);
    const data = buildData(1_000);
    table.create(data);
    await Promise.resolve();
    assert.equal(table.body.children.length, 1_000);
    return { ...table, data };
  };

  const idOf = (row) => row.firstElementChild.textContent;

  const assertRows = (body, data) => {
    assert.equal(body.children.length, data.length);
    assert.equal(idOf(body.firstElementChild), String(data[0].id));
    assert.equal(idOf(body.lastElementChild), String(data.at(-1).id));
  };

  const createRows = async (t, count) => {
    const { body, create } = makeTable(t, templateFactory);
    let data;
    await measure(() => {
      data = buildData(count);
      create(data);
    });
    assertRows(body, data);
  };

  test("Create 1,000 rows", (t) => createRows(t, 1_000));

  test("Replace 1,000 rows", async (t) => {
    const { body, create } = await tableWithRows(t);
    const first = body.firstElementChild;
    let replacement;
    await measure(() => {
      replacement = buildData(1_000);
      create(replacement);
    });
    assertRows(body, replacement);
    assert.notEqual(body.firstElementChild, first);
  });

  test("Update every 10th row", async (t) => {
    const { body, data, update } = await tableWithRows(t);
    await measure(update);
    for (const [i, { label }] of data.entries()) {
      assert.equal(
        body.children[i].children[1].textContent,
        i % 10 === 0 ? label + " !!!" : label
      );
    }
  });

  test("Select a row in a table of 1,000 rows", async (t) => {
    const { body } = await tableWithRows(t);
    const first = body.children[0];
    const second = body.children[1];
    const firstSelect = first.children[1].firstElementChild.onclick;
    const secondSelect = second.children[1].firstElementChild.onclick;
    const event = { preventDefault() {} };
    firstSelect(event);
    await Promise.resolve();
    assert.equal(first.className, "danger");

    await measure(() => secondSelect(event));

    assert.equal(body.children[0], first);
    assert.equal(body.children[1], second);
    assert.equal(first.className, "");
    assert.equal(second.className, "danger");
  });

  test("Swap rows 2 and 999", async (t) => {
    const { body, swap } = await tableWithRows(t);
    const second = body.children[1];
    const penultimate = body.children[998];
    await measure(swap);
    assert.equal(body.children.length, 1_000);
    assert.equal(body.children[1], penultimate);
    assert.equal(body.children[998], second);
  });

  test("Remove a row", async (t) => {
    const { body, data, remove } = await tableWithRows(t);
    const fourth = body.children[3];
    const fifth = body.children[4];
    await measure(() => remove(data[3].id));
    assert.equal(body.children.length, 999);
    assert.equal(fourth.parentNode, null);
    assert.equal(body.children[3], fifth);
  });

  test("Create 10,000 rows", (t) => createRows(t, 10_000));

  test("Append 1,000 rows to 1,000", async (t) => {
    const { body, append } = await tableWithRows(t);
    const last = body.lastElementChild;
    let added;
    await measure(() => {
      added = buildData(1_000);
      append(added);
    });
    assert.equal(body.children.length, 2_000);
    assert.equal(body.children[999], last);
    assert.equal(idOf(body.children[1_000]), String(added[0].id));
    assert.equal(idOf(body.lastElementChild), String(added.at(-1).id));
  });

  test("Clear 1,000 rows", async (t) => {
    const { body, clear } = await tableWithRows(t);
    await measure(clear);
    assert.equal(body.children.length, 0);
  });
};
