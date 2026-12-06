import { describe, it, expect } from "vitest";

import dataTable, { sortRows } from "../dataTable";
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
    // Each value as shown in the title of its cell, read when it is cut
    expect([...row.children].map((cell) => cell.title)).toEqual([
      "Acme",
      "1,250.00",
      "Dec 15, 2026",
      "US dollar",
      "Unpaid",
    ]);
  });

  it("an enum value not in the schema: the value itself", () => {
    const el = mount(
      DataTable({
        label: "Invoices",
        schema,
        rows: bau.state([{ ...acme, currency: "JPY" }]),
      })
    );
    const cell = el.querySelectorAll("tbody td")[3];
    expect(cell.textContent).toBe("JPY");
    expect(cell.title).toBe("JPY");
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

  it("renderCell and renderHeader: a cell, a header of their own", async () => {
    const { a, span, button } = bau.tags;
    const calls = [];
    const el = mount(
      DataTable({
        label: "Invoices",
        schema: [
          {
            ...schema[0],
            // The value, in a link to its row
            renderCell: ({ value, row, field }) => {
              calls.push(field.name);
              return a({ href: `/invoices/${row.id}` }, value);
            },
            renderHeader: ({ field }) => span({ class: "custom" }, field.label),
          },
          schema[1],
          // Not in the rows: an action
          {
            name: "actions",
            label: "Actions",
            type: "string",
            renderCell: ({ row }) => button(`Pay ${row.id}`),
          },
        ],
        rows: bau.state([acme]),
      })
    );
    const row = el.querySelector("tbody tr");
    const link = row.querySelector("td a");
    expect(link.textContent).toBe("Acme");
    expect(link.getAttribute("href")).toBe("/invoices/1");
    expect(calls).toEqual(["payee"]);
    // The others by their type
    expect(cells(row)).toEqual(["Acme", "1,250.00", "Pay 1"]);
    expect(row.children[2].className).toBe("string");
    // The title of a cell of its own: its value; none without
    expect(row.children[0].title).toBe("Acme");
    expect(row.children[2].hasAttribute("title")).toBe(false);
    expect(el.querySelector("th .name .custom").textContent).toBe("Pay to");
    expect(el.querySelectorAll("th")[1].textContent).toBe("Amount");
    await expectAccessible(el);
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

  // Where the order, or the widths, are kept: a state here
  const source = (initial) => {
    const state = bau.state(initial);
    const sets = [];
    return {
      state,
      sets,
      values: () => state.val,
      set: (value) => {
        sets.push(value);
        state.val = value;
      },
    };
  };
  const names = (el) =>
    [...el.querySelectorAll("thead th")].map((th) => th.dataset.name);
  const header = (el, name) => el.querySelector(`th[data-name="${name}"]`);

  describe("the order of the columns", () => {
    const render = (initial = []) => {
      const order = source(initial);
      const el = mount(
        DataTable({ label: "Invoices", schema, rows: bau.state([acme]), order })
      );
      return { order, el };
    };

    const drag = ({ el, from, to }) => {
      const dataTransfer = new DataTransfer();
      const fire = (element, type) => {
        const event = new DragEvent(type, {
          dataTransfer,
          bubbles: true,
          cancelable: true,
        });
        element.dispatchEvent(event);
        return event;
      };
      fire(header(el, from).querySelector(".name"), "dragstart");
      return {
        over: () => fire(header(el, to), "dragover"),
        leave: () => fire(header(el, to), "dragleave"),
        drop: () => fire(header(el, to), "drop"),
      };
    };

    it("the names given first, the others after, in the order of the schema", () => {
      // A name not in the schema: skipped
      const { el } = render(["status", "gone", "amount"]);
      expect(names(el)).toEqual([
        "status",
        "amount",
        "payee",
        "dueDate",
        "currency",
      ]);
      // The cells follow
      expect(cells(el.querySelector("tbody tr"))[0]).toBe("Unpaid");
      expect(header(el, "payee").tabIndex).toBe(0);
      expect(header(el, "payee").getAttribute("aria-keyshortcuts")).toBe(
        "Alt+ArrowLeft Alt+ArrowRight"
      );
      expect(header(el, "payee").querySelector(".name").draggable).toBe(true);
    });

    it("a header dragged onto another: the column moved", async () => {
      const { order, el } = render();
      const { over, leave, drop } = drag({ el, from: "status", to: "amount" });
      expect(over().defaultPrevented).toBe(true);
      await nextFrame();
      expect(header(el, "amount").dataset.over).toBe("true");
      leave();
      await nextFrame();
      expect(header(el, "amount").dataset.over).toBe("false");
      over();
      expect(drop().defaultPrevented).toBe(true);
      expect(order.sets).toEqual([
        ["payee", "status", "amount", "dueDate", "currency"],
      ]);
      await nextFrame();
      expect(names(el)).toEqual(order.sets[0]);
      expect(cells(el.querySelector("tbody tr"))[1]).toBe("Unpaid");
      expect(header(el, "amount").dataset.over).toBe("false");
    });

    it("dropped on itself, or something else: nothing moves", () => {
      const { order, el } = render();
      drag({ el, from: "amount", to: "amount" }).drop();
      // Not a header: no name
      header(el, "payee").dispatchEvent(
        new DragEvent("drop", { dataTransfer: new DataTransfer() })
      );
      expect(order.sets).toEqual([]);
    });

    it("Alt and an arrow move the focused header", async () => {
      const { order, el } = render();
      const key = (name, init) =>
        header(el, name).dispatchEvent(
          new KeyboardEvent("keydown", {
            bubbles: true,
            cancelable: true,
            ...init,
          })
        );
      header(el, "payee").focus();
      expect(key("payee", { key: "ArrowRight", altKey: true })).toBe(false);
      await nextFrame();
      await nextFrame();
      expect(names(el).slice(0, 2)).toEqual(["amount", "payee"]);
      // Focused again
      expect(document.activeElement).toBe(header(el, "payee"));
      key("payee", { key: "ArrowLeft", altKey: true });
      await nextFrame();
      // Nothing moves: the first to the left, without Alt, another key, or
      // a key of the filter inside
      key("payee", { key: "ArrowLeft", altKey: true });
      key("payee", { key: "ArrowRight" });
      key("payee", { key: "Enter", altKey: true });
      // Shift: no widths to change
      key("payee", { key: "ArrowRight", shiftKey: true });
      header(el, "payee")
        .querySelector(".name")
        .dispatchEvent(
          new KeyboardEvent("keydown", {
            key: "ArrowRight",
            altKey: true,
            bubbles: true,
          })
        );
      expect(order.sets).toEqual([
        ["amount", "payee", "dueDate", "currency", "status"],
        ["payee", "amount", "dueDate", "currency", "status"],
      ]);
    });
  });

  describe("the widths of the columns", () => {
    const render = (initial = {}) => {
      const widths = source(initial);
      const el = mount(
        DataTable({
          label: "Invoices",
          schema,
          rows: bau.state([acme]),
          widths,
        })
      );
      const resizer = (name) => header(el, name).querySelector(".resizer");
      return { widths, el, resizer };
    };
    const width = (element) =>
      Math.round(element.getBoundingClientRect().width);

    it("no widths: the widths of the content", async () => {
      const { el, resizer } = render();
      expect(el.classList).not.toContain("resized");
      expect(el.style.width).toBe("");
      expect(header(el, "payee").style.width).toBe("");
      expect(header(el, "payee").getAttribute("aria-keyshortcuts")).toBe(
        "Shift+ArrowLeft Shift+ArrowRight"
      );
      // For the mouse: the keyboard has the header
      expect(resizer("payee").getAttribute("aria-hidden")).toBe("true");
      // Not moved: the header only, not its name, dragged
      expect(header(el, "payee").querySelector(".name").draggable).toBe(false);
      await expectAccessible(el);
    });

    it("with an order: both shortcuts", () => {
      const el = mount(
        DataTable({
          label: "Invoices",
          schema,
          rows: bau.state([acme]),
          order: source([]),
          widths: source({}),
        })
      );
      expect(header(el, "payee").getAttribute("aria-keyshortcuts")).toBe(
        "Alt+ArrowLeft Alt+ArrowRight Shift+ArrowLeft Shift+ArrowRight"
      );
    });

    it("the widths given: the table as wide as its columns", () => {
      const { el, resizer } = render({
        payee: 200,
        amount: 100,
        dueDate: 120,
        currency: 100,
        status: 80,
      });
      expect(el.classList).toContain("resized");
      expect(width(el)).toBe(600);
      expect(width(header(el, "payee"))).toBe(200);
    });

    it("the edge of a header dragged: its column resized, kept once dropped", async () => {
      const { widths, el, resizer } = render();
      const before = [...el.querySelectorAll("thead th")].map((th) =>
        Math.ceil(th.getBoundingClientRect().width)
      );
      // A pointer of a synthetic event can not be captured
      const captured = [];
      resizer("payee").setPointerCapture = (id) => captured.push(id);
      const pointer = (name, type, clientX) =>
        resizer(name).dispatchEvent(
          new PointerEvent(type, {
            pointerId: 1,
            clientX,
            bubbles: true,
            cancelable: true,
          })
        );
      // Moved, or released, before any press: nothing
      pointer("payee", "pointermove", 10);
      pointer("payee", "pointerup", 10);
      expect(pointer("payee", "pointerdown", 100)).toBe(false);
      expect(captured).toEqual([1]);
      pointer("payee", "pointermove", 130);
      // Another edge: not the one dragged
      pointer("amount", "pointermove", 500);
      await nextFrame();
      expect(resizer("payee").dataset.resizing).toBe("true");
      expect(width(header(el, "payee"))).toBe(before[0] + 30);
      expect(width(header(el, "amount"))).toBe(before[1]);
      // Not saved until dropped
      expect(widths.sets).toEqual([]);
      // Never narrower than 48 pixels
      pointer("payee", "pointermove", -1000);
      pointer("payee", "pointerup", -1000);
      expect(widths.sets).toHaveLength(1);
      expect(widths.sets[0].payee).toBe(48);
      expect(widths.sets[0].amount).toBe(before[1]);
      await nextFrame();
      expect(resizer("payee").dataset.resizing).toBe("false");
      expect(width(header(el, "payee"))).toBe(48);
    });

    it("Shift and an arrow resize the focused header", async () => {
      const { widths, el } = render();
      const key = (init, target = header(el, "payee")) =>
        target.dispatchEvent(
          new KeyboardEvent("keydown", {
            bubbles: true,
            cancelable: true,
            ...init,
          })
        );
      // Not resized yet: from the widths shown
      const shown = Math.ceil(
        header(el, "payee").getBoundingClientRect().width
      );
      expect(key({ key: "ArrowRight", shiftKey: true })).toBe(false);
      expect(widths.sets[0].payee).toBe(shown + 16);
      // Pressed again before a render: from the last widths
      key({ key: "ArrowLeft", shiftKey: true });
      key({ key: "ArrowLeft", shiftKey: true });
      // Nothing: without Shift, Alt without an order, another key, a key of
      // the filter inside
      key({ key: "ArrowLeft" });
      key({ key: "ArrowLeft", altKey: true });
      key({ key: "Enter", shiftKey: true });
      key(
        { key: "ArrowLeft", shiftKey: true },
        header(el, "payee").querySelector(".name")
      );
      expect(widths.sets.map(({ payee }) => payee)).toEqual([
        shown + 16,
        shown,
        shown - 16,
      ]);
      await nextFrame();
      expect(
        Math.round(header(el, "payee").getBoundingClientRect().width)
      ).toBe(shown - 16);
    });
  });
});

describe("sortRows", () => {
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
      payee: "INV-10",
      amount: 500,
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "2",
      payee: "inv-2",
      amount: null,
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "3",
      payee: "Inv-1",
      amount: 90,
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "4",
      payee: undefined,
      amount: 1200,
      dueDate: "2027-01-05",
      status: "paid",
    },
  ];
  const ids = (sort) => sortRows({ schema, rows, sort }).map(({ id }) => id);

  it("not sorted, or by a column not in the schema: the rows as they are", () => {
    expect(sortRows({ schema, rows })).toBe(rows);
    expect(sortRows({ schema, rows, sort: "gone" })).toBe(rows);
  });

  it("numbers, ascending or descending; no value last", () => {
    expect(ids("amount")).toEqual(["3", "1", "4", "2"]);
    expect(ids("-amount")).toEqual(["4", "1", "3", "2"]);
  });

  it("texts in the order of the language, whatever the case", () => {
    expect(ids("payee")).toEqual(["3", "2", "1", "4"]);
    expect(ids("-payee")).toEqual(["1", "2", "3", "4"]);
  });

  it("dates; the same date in the order of the rows", () => {
    expect(ids("dueDate")).toEqual(["2", "1", "3", "4"]);
    expect(ids("-dueDate")).toEqual(["4", "1", "3", "2"]);
  });

  it("an enum in the order of its values", () => {
    expect(ids("status")).toEqual(["2", "4", "1", "3"]);
  });

  it("a new array: the rows given unchanged", () => {
    const before = [...rows];
    sortRows({ schema, rows, sort: "amount" });
    expect(rows).toEqual(before);
  });
});

describe("dataTable sorted", () => {
  const { bau } = context;
  const DataTable = dataTable(context, { locale: "en-US" });
  const { span } = bau.tags;
  const schema = [
    {
      name: "payee",
      label: "Pay to",
      type: "string",
      renderHeader: ({ field }) => span({ class: "custom" }, field.label),
    },
    { name: "amount", label: "Amount", type: "number" },
    { name: "actions", label: "Actions", type: "string", sortable: false },
  ];
  const rows = bau.state([
    { id: "1", payee: "Acme", amount: 500 },
    { id: "2", payee: "Globex", amount: 90 },
  ]);
  const header = (el, name) => el.querySelector(`th[data-name="${name}"]`);

  it("without sort: the names are not buttons", () => {
    const el = mount(DataTable({ label: "Invoices", schema, rows }));
    expect(el.querySelector("button.sort")).toBeNull();
    expect(header(el, "amount").hasAttribute("aria-sort")).toBe(false);
  });

  it("a click on a name: ascending, descending, then not sorted", async () => {
    const value = bau.state(undefined);
    const sets = [];
    const sort = {
      values: () => value.val,
      set: (next) => {
        sets.push(next);
        value.val = next;
      },
    };
    const el = mount(DataTable({ label: "Invoices", schema, rows, sort }));
    const amount = header(el, "amount").querySelector("button.sort");
    expect(amount.type).toBe("button");
    expect(amount.textContent).toBe("Amount");
    // Its own header, in the button
    expect(
      header(el, "payee").querySelector("button.sort .custom").textContent
    ).toBe("Pay to");
    // An action: not sortable
    expect(header(el, "actions").querySelector("button.sort")).toBeNull();
    expect(header(el, "actions").hasAttribute("aria-sort")).toBe(false);
    expect(header(el, "amount").hasAttribute("aria-sort")).toBe(false);

    amount.click();
    await nextFrame();
    expect(header(el, "amount").getAttribute("aria-sort")).toBe("ascending");
    expect(header(el, "payee").hasAttribute("aria-sort")).toBe(false);
    amount.click();
    await nextFrame();
    expect(header(el, "amount").getAttribute("aria-sort")).toBe("descending");
    amount.click();
    await nextFrame();
    expect(header(el, "amount").hasAttribute("aria-sort")).toBe(false);
    // Another column: by it alone
    header(el, "payee").querySelector("button.sort").click();
    expect(sets).toEqual(["amount", "-amount", undefined, "payee"]);
    await expectAccessible(el);
  });
});
