import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import { test } from "node:test";
import { Window } from "happy-dom";
import Bau from "../bau.js";
import { buildData } from "../../examples/benchmark/frameworks/common/data.js";

const makeTable = (t, initialSelection = 0) => {
  const window = new Window();
  t.after(() => window.happyDOM.close());

  const bau = Bau({ window });
  const { a, span, table, tbody, td, tr } = bau.tags;
  const rows = bau.state([]);
  const selectedId = bau.state(initialSelection);
  const select = (id) => (event) => {
    event.preventDefault();
    selectedId.val = id;
  };
  const remove = (id) => (event) => {
    event.preventDefault();
    const index = rows.val.findIndex((row) => row.id === id);
    if (index !== -1) rows.val.splice(index, 1);
  };
  const renderRow = ({ id, label }) =>
    tr(
      { class: () => (selectedId.val === id ? "danger" : "") },
      td({ class: "col-md-1" }, id),
      td({ class: "col-md-4" }, a({ onclick: select(id) }, label)),
      td(
        { class: "col-md-1" },
        a(
          { onclick: remove(id) },
          span({ class: "glyphicon glyphicon-remove", "aria-hidden": true })
        )
      ),
      td({ class: "col-md-6" })
    );
  const body = bau.loop(rows, tbody(), renderRow, { key: ({ id }) => id });
  window.document.body.appendChild(table(body));

  const create = (data) => {
    rows.val = data.map(({ id, label }) => ({ id, label: bau.state(label) }));
  };
  return { body, create, selectedId };
};

// Bau flushes DOM updates in a microtask. Stop timing before assertions
// and before work scheduled for a later frame.
const measure = async (t, run) => {
  const start = performance.now();
  run();
  await Promise.resolve();
  t.diagnostic(`${(performance.now() - start).toFixed(2)} ms`);
};

test("Create 10,000 rows", async (t) => {
  const { body, create } = makeTable(t);
  let data;
  await measure(t, () => {
    data = buildData(10_000);
    create(data);
  });

  assert.equal(body.children.length, 10_000);
  assert.equal(body.firstElementChild.firstElementChild.textContent, String(data[0].id));
  assert.equal(body.lastElementChild.firstElementChild.textContent, String(data.at(-1).id));
});

test("Select a row in a table of 1,000 rows", async (t) => {
  const data = buildData(1_000);
  const { body, create, selectedId } = makeTable(t, data[0].id);
  create(data);
  await Promise.resolve();
  const first = body.children[0];
  const second = body.children[1];
  assert.equal(first.className, "danger");

  await measure(t, () => {
    selectedId.val = data[1].id;
  });

  assert.equal(body.children[0], first);
  assert.equal(body.children[1], second);
  assert.equal(first.className, "");
  assert.equal(second.className, "danger");
});
