// The solid-next keyed implementation of js-framework-benchmark, by Stefan
// Krause and contributors, Apache License 2.0:
// https://github.com/krausest/js-framework-benchmark/blob/8ad1982b1f455d6bf5ee0db7243033a277d69c9a/frameworks/keyed/solid-next/src/main.jsx
// Changed: the rows from ../common/data.js, mounted on #app, the h1 title.
import { createSignal, createStore } from "solid-js";
import { render } from "@solidjs/web";
import { buildData as buildRows } from "../common/data.js";

// A signal for the label of each row: updated in place
const buildData = (count) =>
  buildRows(count).map(({ id, label: text }) => {
    const [label, setLabel] = createSignal(text);
    return { id, label, setLabel };
  });

const Button = ([id, text, fn]) => (
  <div class="col-sm-6 smallpad">
    <button prop:id={id} class="btn btn-primary btn-block" type="button" onClick={fn}>
      {text}
    </button>
  </div>
);

render(() => {
  const [data, setData] = createSignal([]);
  const [selected, setSelected] = createStore({ selected: null });
  const run = () => setData(buildData(1_000));
  const runLots = () => setData(buildData(10_000));
  const add = () => setData((d) => [...d, ...buildData(1_000)]);
  const update = () => {
    for (let i = 0, d = data(), len = d.length; i < len; i += 10) d[i].setLabel((l) => l + " !!!");
  };
  const clear = () => setData([]);
  const swapRows = () => {
    const list = data().slice();
    if (list.length > 998) {
      let item = list[1];
      list[1] = list[998];
      list[998] = item;
      setData(list);
    }
  };
  const setSelectedId = (id) =>
    setSelected((s) => {
      const prev = s.selected;
      if (prev != null && id !== prev) delete s[prev];
      s[id] = true;
      s.selected = id;
    });

  return (
    <div class="container">
      <div class="jumbotron">
        <div class="row">
          <div class="col-md-6">
            <h1>SolidJS</h1>
          </div>
          <div class="col-md-6">
            <div class="row">
              <Button {...["run", "Create 1,000 rows", run]} />
              <Button {...["runlots", "Create 10,000 rows", runLots]} />
              <Button {...["add", "Append 1,000 rows", add]} />
              <Button {...["update", "Update every 10th row", update]} />
              <Button {...["clear", "Clear", clear]} />
              <Button {...["swaprows", "Swap Rows", swapRows]} />
            </div>
          </div>
        </div>
      </div>
      <table class="table table-hover table-striped test-data">
        <tbody>
          <For each={data()}>
            {(row) => {
              const { id: rowId, label } = row;
              return (
                <tr class={selected[rowId] ? "danger" : ""}>
                  <td class="col-md-1" textContent={rowId} />
                  <td class="col-md-4">
                    <a onClick={() => setSelectedId(rowId)} textContent={label()} />
                  </td>
                  <td class="col-md-1">
                    <a onClick={() => setData((d) => d.toSpliced(d.findIndex((d) => d.id === rowId), 1))}>
                      <span class="glyphicon glyphicon-remove" aria-hidden="true" />
                    </a>
                  </td>
                  <td class="col-md-6" />
                </tr>
              ); // prettier-ignore
            }}
          </For>
        </tbody>
      </table>
      <span class="preloadicon glyphicon glyphicon-remove" aria-hidden="true" />
    </div>
  );
}, document.getElementById("app"));
