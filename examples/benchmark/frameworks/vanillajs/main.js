// The reference implementation: plain DOM, keyed, written for speed.
// Each row is cloned from a template, keeps its element and its label text
// node, and the clicks on the table are handled by one listener.
import { buildData } from "../common/data.js";

const tbody = document.querySelector("tbody");

const template = document.createElement("template");
template.innerHTML =
  '<tr><td class="col-md-1"> </td><td class="col-md-4"><a> </a></td>' +
  '<td class="col-md-1"><a><span class="glyphicon glyphicon-remove" aria-hidden="true"></span></a></td>' +
  '<td class="col-md-6"></td></tr>';
const rowTemplate = template.content.firstChild;

// The rows shown, in order: { id, label, el, labelNode }
let rows = [];
let selected = null;

const createRow = ({ id, label }) => {
  const el = rowTemplate.cloneNode(true);
  const idCell = el.firstChild;
  idCell.firstChild.nodeValue = id;
  const labelNode = idCell.nextSibling.firstChild.firstChild;
  labelNode.nodeValue = label;
  const row = { id, label, el, labelNode };
  el._row = row;
  return row;
};

const append = (data) => {
  for (let i = 0; i < data.length; i++) {
    const row = createRow(data[i]);
    rows.push(row);
    tbody.appendChild(row.el);
  }
};

const clear = () => {
  rows = [];
  selected = null;
  tbody.textContent = "";
};

const create = (count) => {
  clear();
  append(buildData(count));
};

const update = () => {
  for (let i = 0; i < rows.length; i += 10) {
    const row = rows[i];
    row.label += " !!!";
    row.labelNode.nodeValue = row.label;
  }
};

const swapRows = () => {
  if (rows.length > 998) {
    const a = rows[1];
    const b = rows[998];
    const afterB = b.el.nextSibling;
    tbody.insertBefore(b.el, a.el);
    tbody.insertBefore(a.el, afterB);
    rows[1] = b;
    rows[998] = a;
  }
};

const select = (row) => {
  if (selected) selected.el.className = "";
  row.el.className = "danger";
  selected = row;
};

const remove = (row) => {
  row.el.remove();
  rows.splice(rows.indexOf(row), 1);
  if (selected === row) selected = null;
};

tbody.addEventListener("click", (event) => {
  const a = event.target.closest("a");
  if (!a) return;
  event.preventDefault();
  const row = a.closest("tr")._row;
  a.parentNode.className === "col-md-4" ? select(row) : remove(row);
});

const on = (id, handler) => (document.getElementById(id).onclick = handler);
on("run", () => create(1000));
on("runlots", () => create(10000));
on("add", () => append(buildData(1000)));
on("update", update);
on("clear", clear);
on("swaprows", swapRows);
