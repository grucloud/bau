import Bau from "@grucloud/bau";
import { buildData as buildRows } from "../common/data.js";

const bau = Bau();

const { a, button, div, tr, td, table, tbody, h1, span } = bau.tags;

const buildData = (count) =>
  buildRows(count).map(({ id, label }) => ({ id, label: bau.state(label) }));

const dataState = bau.state([]);
// The selection: a state per row, true when it is selected. Selecting a row
// changes the state of the previous row and the new one: only those two rows
// are updated, not every row of the table.
let selectedRow;
const unselect = () => {
  if (selectedRow) selectedRow.val = false;
  selectedRow = undefined;
};

const run = () => {
  dataState.val = buildData(1000);
  unselect();
};

const runLots = () => {
  dataState.val = buildData(10000);
  unselect();
};

const add = () => {
  dataState.val.push(...buildData(1000));
};

const update = () => {
  const data = dataState.val;
  for (let i = 0; i < data.length; i += 10) {
    data[i].label.val += " !!!";
  }
};

const swapRows = () => {
  const data = dataState.val;
  if (data.length > 998) {
    const dataTmp = data[1];
    data[1] = data[998];
    data[998] = dataTmp;
  }
};

const clear = () => {
  dataState.val = [];
  unselect();
};

const remove = (id) => (event) => {
  event.preventDefault();
  const idx = dataState.val.findIndex((d) => d.id === id);
  if (idx > -1) {
    dataState.val.splice(idx, 1);
  }
};

const select = (selected) => (event) => {
  event.preventDefault();
  unselect();
  selectedRow = selected;
  selected.val = true;
};

const Row = ({ id, label }) => {
  const selected = bau.state(false);
  // No href, as the other frameworks: a link with an href takes the focus
  // when clicked, painted again
  return tr(
    { class: () => (selected.val ? "danger" : "") },
    td({ class: "col-md-1" }, id),
    td({ class: "col-md-4" }, a({ onclick: select(selected) }, label)),
    td(
      { class: "col-md-1" },
      a(
        { onclick: remove(id) },
        span({ class: "glyphicon glyphicon-remove", "aria-hidden": true })
      )
    ),
    td({ class: "col-md-6" })
  );
};

const Button = ({ id, title, onclick }) =>
  div(
    { class: "col-sm-6 smallpad" },
    button(
      { type: "button", class: "btn btn-primary btn-block", id, onclick },
      title
    )
  );

const Jumbotron = ({}) =>
  div(
    { class: "jumbotron" },
    div(
      { class: "row" },
      div({ class: "col-md-6" }, h1("Bau.js")),
      div(
        { class: "col-md-6" },
        div(
          { class: "row" },
          Button({ id: "run", title: "Create 1,000 rows", onclick: run }),
          Button({
            id: "runlots",
            title: "Create 10,000 rows",
            onclick: runLots,
          }),
          Button({
            id: "add",
            title: "Append 1,000 rows",
            onclick: add,
          }),
          Button({
            id: "update",
            title: "Update every 10th row",
            onclick: update,
          }),
          Button({
            id: "clear",
            title: "Clear",
            onclick: clear,
          }),
          Button({
            id: "swaprows",
            title: "Swap Row",
            onclick: swapRows,
          })
        )
      )
    )
  );

const Main = () =>
  div(
    { class: "container" },
    Jumbotron({}),
    table(
      { class: "table table-hover table-striped test-data" },
      // Keyed: the row of an item belongs to it, by its id. Swapping or
      // removing rows moves or removes their elements, without rendering
      bau.loop(dataState, tbody(), Row, { key: ({ id }) => id }),
      span({
        class: "preloadicon glyphicon glyphicon-remove",
        "aria-hidden": true,
      })
    )
  );

const app = document.getElementById("app");
app.replaceChildren(Main({}));
