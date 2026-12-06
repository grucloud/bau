import { describe, it, expect } from "vitest";

import dataFilter, { filterRows } from "../dataFilter";
import dataTable from "../dataTable";
import { context, mount, expectAccessible } from "./helpers";

const schema = [
  { name: "payee", label: "Pay to", type: "string" },
  { name: "amount", label: "Amount", type: "number" },
  { name: "dueDate", label: "Due date", type: "date" },
  {
    name: "status",
    label: "Status",
    type: "enum",
    values: [
      { value: "paid", label: "Paid" },
      { value: "unpaid", label: "Unpaid" },
    ],
  },
];

const rows = [
  {
    id: "1",
    payee: "Acme",
    amount: 100,
    dueDate: "2026-12-01",
    status: "paid",
  },
  {
    id: "2",
    payee: "Globex",
    amount: 500,
    dueDate: "2026-12-15",
    status: "unpaid",
  },
  {
    id: "3",
    payee: null,
    amount: 900,
    dueDate: "2027-01-10",
    status: "unpaid",
  },
];

const ids = (filter) =>
  filterRows({ schema, rows, filter }).map(({ id }) => id);

describe("filterRows", () => {
  it("no filter: all the rows", () => {
    expect(ids({})).toEqual(["1", "2", "3"]);
  });

  it("a string: the values containing it, whatever the case", () => {
    expect(ids({ payee: " ACM " })).toEqual(["1"]);
    expect(ids({ payee: "" })).toEqual(["1", "2", "3"]);
  });

  it("a number: from its min to its max, each optional", () => {
    expect(ids({ amount: { min: 500 } })).toEqual(["2", "3"]);
    expect(ids({ amount: { max: 500 } })).toEqual(["1", "2"]);
    expect(ids({ amount: { min: 200, max: 800 } })).toEqual(["2"]);
    expect(ids({ amount: {} })).toEqual(["1", "2", "3"]);
  });

  it("a date: from and to, included, each optional", () => {
    expect(ids({ dueDate: { from: "2026-12-15" } })).toEqual(["2", "3"]);
    expect(ids({ dueDate: { to: "2026-12-15" } })).toEqual(["1", "2"]);
    expect(ids({ dueDate: { from: "", to: "" } })).toEqual(["1", "2", "3"]);
  });

  it("an enum: its value, or all", () => {
    expect(ids({ status: "unpaid" })).toEqual(["2", "3"]);
    expect(ids({ status: "" })).toEqual(["1", "2", "3"]);
  });

  it("the filters of several fields: all must pass", () => {
    expect(ids({ status: "unpaid", amount: { max: 600 } })).toEqual(["2"]);
  });
});

describe("dataFilter", () => {
  const { bau } = context;
  const filters = dataFilter(context, { class: "invoices" });
  const DataTable = dataTable(context, { locale: "en-US" });

  // The fields with their filter; the id without
  const filtered = [
    { name: "id", label: "Id", type: "string" },
    ...schema.map((field) => ({ ...field, filter: filters[field.type] })),
  ];

  const type = (element, value, event = "input") => {
    element.value = value;
    element.dispatchEvent(new Event(event, { bubbles: true }));
  };

  const render = () => {
    const filter = bau.state({});
    const el = mount(
      DataTable({
        label: "Invoices",
        schema: filtered,
        rows: bau.state(rows),
        filter,
      })
    );
    const form = el.querySelector("caption form");
    return { filter, el, form, field: (name) => form.elements.namedItem(name) };
  };

  it("under each header, the filter of its field", async () => {
    const { el, form, field } = render();
    const cells = el.querySelectorAll("thead tr.filters td");
    expect(cells).toHaveLength(5);
    // The id has no filter
    expect(cells[0].children).toHaveLength(0);
    expect(cells[1].querySelector(".data-filter").classList).toContain(
      "invoices"
    );
    // The inputs in the header belong to the form of the caption
    expect(field("payee").type).toBe("search");
    expect(field("payee").getAttribute("aria-label")).toBe("Filter Pay to");
    expect(field("amount-min").type).toBe("number");
    expect(field("amount-max").placeholder).toBe("Max");
    expect(field("dueDate-from").type).toBe("date");
    expect(field("dueDate-to").getAttribute("aria-label")).toBe("Due date to");
    expect([...field("status").options].map((o) => o.text)).toEqual([
      "All",
      "Paid",
      "Unpaid",
    ]);
    expect(form.elements).toHaveLength(7);
    await expectAccessible(el);
  });

  it("each change gives the filter a new value", () => {
    const { filter, field } = render();
    type(field("payee"), "acme");
    type(field("amount-min"), "100");
    type(field("amount-max"), "600");
    type(field("dueDate-from"), "2026-12-01");
    type(field("status"), "unpaid", "change");
    expect(filter.val).toEqual({
      payee: "acme",
      amount: { min: 100, max: 600 },
      dueDate: { from: "2026-12-01" },
      status: "unpaid",
    });
    // An empty bound: no bound
    type(field("amount-min"), "");
    expect(filter.val.amount).toEqual({ min: undefined, max: 600 });
  });

  it("Clear empties the fields and the filter", () => {
    const { form, filter, field } = render();
    type(field("payee"), "acme");
    type(field("status"), "paid", "change");
    form.querySelector("button[type=reset]").click();
    expect(filter.val).toEqual({});
    expect(field("payee").value).toBe("");
    expect(field("status").value).toBe("");
  });

  it("Enter does not submit the page", () => {
    const { form } = render();
    const submit = new Event("submit", { cancelable: true });
    form.dispatchEvent(submit);
    expect(submit.defaultPrevented).toBe(true);
  });

  it("without options", () => {
    const { string } = dataFilter(context);
    const el = string({
      field: schema[0],
      filter: bau.state({}),
      form: "none",
    });
    expect(el.className).toContain("data-filter");
  });
});
