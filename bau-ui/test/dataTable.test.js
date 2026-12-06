import { describe, it, expect } from "vitest";

import dataTable from "../dataTable";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

describe("dataTable", () => {
  const { bau } = context;
  const DataTable = dataTable(context, { locale: "en-US", class: "invoices" });

  const schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    { name: "dueDate", label: "Due date", type: "date" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [{ value: "USD", label: "US dollar" }],
    },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];
  const acme = {
    id: "1",
    payee: "Acme",
    amount: 1250,
    dueDate: "2026-12-15",
    currency: "USD",
    status: "unpaid",
  };

  const cells = (row) =>
    [...row.querySelectorAll("td")].map((cell) => cell.textContent);

  it("a header per field, in the order of the schema", async () => {
    const el = mount(
      DataTable({
        id: "invoices",
        label: "Invoices",
        schema,
        rows: bau.state([acme]),
      })
    );
    expect(el.id).toBe("invoices");
    expect(el.classList).toContain("invoices");
    expect(el.querySelector("caption").textContent).toBe("Invoices");
    expect(
      [...el.querySelectorAll("th")].map((header) => [
        header.textContent,
        header.scope,
        header.dataset.name,
      ])
    ).toEqual([
      ["Pay to", "col", "payee"],
      ["Amount", "col", "amount"],
      ["Due date", "col", "dueDate"],
      ["Currency", "col", "currency"],
      ["Status", "col", "status"],
    ]);
    await expectAccessible(el);
  });

  it("each value shown by the type of its field", () => {
    const el = mount(
      DataTable({ label: "Invoices", schema, rows: bau.state([acme]) })
    );
    const row = el.querySelector("tbody tr");
    expect(row.dataset.id).toBe("1");
    expect(cells(row)).toEqual([
      "Acme",
      "1,250.00",
      "Dec 15, 2026",
      "US dollar",
      "Unpaid",
    ]);
    // A number to the right; a date kept for machines; an enum value with a
    // color in a chip
    expect(row.children[1].className).toBe("number");
    expect(row.querySelector("time").getAttribute("datetime")).toBe(
      "2026-12-15"
    );
    const status = row.querySelector(".chip");
    expect(status.textContent).toBe("Unpaid");
    expect(status.classList).toContain("danger");
  });

  it("an enum value not in the schema: the value itself", () => {
    const el = mount(
      DataTable({
        label: "Invoices",
        schema,
        rows: bau.state([{ ...acme, currency: "JPY" }]),
      })
    );
    expect(cells(el.querySelector("tbody tr"))[3]).toBe("JPY");
  });

  it("the rows in a state: the body follows them", async () => {
    const rows = bau.state([acme]);
    const el = mount(DataTable({ label: "Invoices", schema, rows }));
    rows.val = [acme, { ...acme, id: "2", payee: "Globex", status: "paid" }];
    await nextFrame();
    const body = el.querySelectorAll("tbody tr");
    expect(body).toHaveLength(2);
    expect(cells(body[1])[0]).toBe("Globex");
    // None: a line tells it
    rows.val = [];
    await nextFrame();
    const empty = el.querySelectorAll("tbody td");
    expect(empty).toHaveLength(1);
    expect(empty[0].textContent).toBe("No rows");
    expect(empty[0].colSpan).toBe(5);
  });

  it("the language of the browser by default", () => {
    const Table = dataTable(context);
    const el = mount(
      Table({
        label: "Invoices",
        schema: [{ name: "amount", label: "Amount", type: "number" }],
        rows: bau.state([{ id: "1", amount: 2 }]),
      })
    );
    expect(el.querySelector("td").textContent).toBe(
      new Intl.NumberFormat(undefined, { minimumFractionDigits: 2 }).format(2)
    );
  });
});
