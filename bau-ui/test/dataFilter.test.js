import { describe, it, expect } from "vitest";
import { userEvent } from "vitest/browser";

import dataFilter, { filterRows, keyOf } from "../dataFilter";
import dataTable from "../dataTable";
import { context, mount, nextFrame, expectAccessible } from "./helpers";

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
  it("the key of a field, or of one of its bounds", () => {
    expect(keyOf(schema[0])).toBe("payee");
    expect(keyOf(schema[1], "min")).toBe("amount-min");
  });

  it("no filter: all the rows", () => {
    expect(ids({})).toEqual(["1", "2", "3"]);
  });

  it("a string: the values containing it, whatever the case", () => {
    expect(ids({ payee: " ACM " })).toEqual(["1"]);
    expect(ids({ payee: "" })).toEqual(["1", "2", "3"]);
  });

  it("a number: from its min to its max, each optional", () => {
    expect(ids({ "amount-min": "500" })).toEqual(["2", "3"]);
    expect(ids({ "amount-max": "500" })).toEqual(["1", "2"]);
    expect(ids({ "amount-min": "200", "amount-max": "800" })).toEqual(["2"]);
    expect(ids({ "amount-min": "" })).toEqual(["1", "2", "3"]);
  });

  it("a date: from and to, included, each optional", () => {
    expect(ids({ "dueDate-from": "2026-12-15" })).toEqual(["2", "3"]);
    expect(ids({ "dueDate-to": "2026-12-15" })).toEqual(["1", "2"]);
    expect(ids({ "dueDate-from": "", "dueDate-to": "" })).toEqual([
      "1",
      "2",
      "3",
    ]);
  });

  it("an enum: one of its values, several, or all", () => {
    expect(ids({ status: "unpaid" })).toEqual(["2", "3"]);
    expect(ids({ status: "paid,unpaid" })).toEqual(["1", "2", "3"]);
    expect(ids({ status: "" })).toEqual(["1", "2", "3"]);
  });

  it("the filters of several fields: all must pass", () => {
    expect(ids({ status: "unpaid", "amount-max": "600" })).toEqual(["2"]);
  });

  it("missing number or date values do not pass active range filters", () => {
    const withMissing = [
      ...rows,
      { id: "4", payee: null, amount: null, dueDate: null, status: "paid" },
      {
        id: "5",
        payee: undefined,
        amount: undefined,
        dueDate: undefined,
        status: "paid",
      },
      { id: "6", payee: "", amount: 200, dueDate: "", status: "paid" },
      {
        id: "7",
        payee: "Blank",
        amount: "",
        dueDate: "2026-06-01",
        status: "paid",
      },
      {
        id: "8",
        payee: "Invalid",
        amount: Number.NaN,
        dueDate: "2026-06-01",
        status: "paid",
      },
    ];
    const matchIds = (filter) =>
      filterRows({ schema, rows: withMissing, filter }).map(({ id }) => id);
    expect(matchIds({ "amount-max": "500" })).toEqual(["1", "2", "6"]);
    expect(matchIds({ "amount-min": "-10" })).toEqual(["1", "2", "3", "6"]);
    expect(matchIds({ "dueDate-from": "2026-01-01" })).toEqual([
      "1",
      "2",
      "3",
      "7",
      "8",
    ]);
    expect(matchIds({ "dueDate-to": "2026-12-31" })).toEqual([
      "1",
      "2",
      "7",
      "8",
    ]);
  });
});

describe("dataFilter", () => {
  const { bau } = context;
  const filters = dataFilter(context, { class: "invoices", locale: "en-US" });
  const { DataTable } = dataTable(context, { locale: "en-US" });

  // The fields with their filter; the id without
  const filtered = [
    { name: "id", label: "Id", type: "string" },
    ...schema.map((field) => ({ ...field, filter: filters[field.type] })),
  ];

  // The typing paused: a text filtered
  const pause = () => new Promise((resolve) => setTimeout(resolve, 350));

  const type = (element, value, event = "input") => {
    element.value = value;
    element.dispatchEvent(new Event(event, { bubbles: true }));
  };

  // The values of the filters in a state, like the query of the url
  const render = (initial = {}) => {
    const values = bau.state(initial);
    const changes = [];
    const filter = {
      values: () => values.val,
      set: (change) => {
        changes.push(change);
        values.val = { ...values.val, ...change };
      },
    };
    const el = mount(
      DataTable({
        label: "Invoices",
        schema: filtered,
        rows: bau.state(rows),
        filter,
      })
    );
    const header = (name) => el.querySelector(`th[data-name="${name}"]`);
    const popover = (name) => header(name).querySelector("[popover]");
    return {
      values,
      changes,
      el,
      header,
      popover,
      button: (name) => header(name).querySelector("button[popovertarget]"),
      badge: (name) => header(name).querySelector(".badge")?.textContent,
      field: (name, key = name) =>
        popover(name).querySelector("form").elements.namedItem(key),
    };
  };

  it("next to each name, a button opening the filter of its field", async () => {
    const { el, header, button, popover, field } = render();
    // The id has no filter
    expect(header("id").querySelector(".data-filter")).toBeNull();
    expect(header("payee").querySelector(".data-filter").classList).toContain(
      "invoices"
    );
    expect(button("payee").getAttribute("aria-label")).toBe("Filter Pay to");
    expect(button("payee").getAttribute("popovertarget")).toBe(
      popover("payee").id
    );
    expect(popover("payee").getAttribute("aria-label")).toBe("Pay to filter");
    // Closed until clicked
    expect(popover("payee").checkVisibility()).toBe(false);
    button("payee").click();
    expect(popover("payee").matches(":popover-open")).toBe(true);
    expect(popover("payee").checkVisibility()).toBe(true);
    expect(field("payee").type).toBe("search");
    expect(field("payee").autofocus).toBe(true);
    expect(field("amount", "amount-min").type).toBe("number");
    expect(field("amount", "amount-max").autofocus).toBe(false);
    expect(field("dueDate", "dueDate-from").type).toBe("date");
    // A checkbox per value
    expect([...field("status")].map((box) => [box.type, box.value])).toEqual([
      ["checkbox", "paid"],
      ["checkbox", "unpaid"],
    ]);
    await expectAccessible(el);
  });

  it("filtered as typed: the values, a badge with them", async () => {
    const { values, button, badge, field } = render();
    expect(badge("payee")).toBeUndefined();
    expect(button("payee").dataset.active).toBe("false");
    type(field("payee"), "acme");
    type(field("amount", "amount-min"), "100");
    type(field("dueDate", "dueDate-to"), "2026-12-31");
    await pause();
    expect(values.val).toEqual({
      payee: "acme",
      "amount-min": "100",
      "dueDate-to": "2026-12-31",
    });
    await nextFrame();
    expect(badge("payee")).toBe("acme");
    expect(button("payee").dataset.active).toBe("true");
    expect(badge("amount")).toBe("≥ 100");
    expect(badge("dueDate")).toBe("≤ Dec 31, 2026");
    type(field("amount", "amount-max"), "600");
    type(field("amount", "amount-min"), "");
    await nextFrame();
    expect(badge("amount")).toBe("≤ 600");
    type(field("amount", "amount-min"), "100");
    await nextFrame();
    expect(badge("amount")).toBe("100 – 600");
    // Empty: the key removed
    type(field("payee"), "");
    await pause();
    expect(values.val.payee).toBeUndefined();
    await nextFrame();
    expect(badge("payee")).toBeUndefined();
  });

  it("a text: filtered once the typing pauses", async () => {
    const { changes, field } = render();
    for (const text of ["a", "ac", "acm", "acme"]) type(field("payee"), text);
    expect(changes).toEqual([]);
    await pause();
    // Once, with the text typed
    expect(changes).toEqual([{ payee: "acme" }]);
  });

  it("a text being typed: applied by Enter, dropped by Clear", async () => {
    const { values, changes, button, popover, field } = render();
    button("payee").click();
    type(field("payee"), "acme");
    const submit = new Event("submit", { cancelable: true });
    popover("payee").querySelector("form").dispatchEvent(submit);
    // Now, not after the delay
    expect(values.val.payee).toBe("acme");

    button("payee").click();
    type(field("payee"), "globex");
    popover("payee").querySelector("button[type=button]").click();
    expect(values.val.payee).toBeUndefined();
    await pause();
    // The text typed before Clear: not applied after it
    expect(values.val.payee).toBeUndefined();
    expect(changes).toEqual([{ payee: "acme" }, { payee: undefined }]);
  });

  it("the same value again: the filter unchanged", () => {
    const { changes, field } = render({ payee: "acme" });
    // A date being typed gives "" again and again
    type(field("dueDate", "dueDate-from"), "");
    type(field("payee"), "acme");
    expect(changes).toEqual([]);
  });

  it("the values of an enum checked: in the order of the schema", async () => {
    const { values, badge, field } = render();
    const [paid, unpaid] = field("status");
    unpaid.click();
    paid.click();
    expect(values.val.status).toBe("paid,unpaid");
    await nextFrame();
    expect(badge("status")).toBe("Paid, Unpaid");
    paid.click();
    unpaid.click();
    expect(values.val.status).toBeUndefined();
  });

  it("the values given: the inputs and the badges follow", async () => {
    const { values, badge, field } = render({
      "amount-min": "100",
      // A value not in the schema: shown as is
      status: "unpaid,lost",
    });
    expect(field("amount", "amount-min").value).toBe("100");
    expect([...field("status")].map((box) => box.checked)).toEqual([
      false,
      true,
    ]);
    expect(badge("status")).toBe("Unpaid, lost");
    values.val = { payee: "globex" };
    await nextFrame();
    expect(field("payee").value).toBe("globex");
    expect(field("amount", "amount-min").value).toBe("");
    expect(field("status")[1].checked).toBe(false);
  });

  it("Clear removes the keys of its field, and closes", () => {
    const { values, button, popover } = render({
      "amount-min": "100",
      "amount-max": "600",
      status: "paid",
    });
    button("amount").click();
    popover("amount").querySelector("button[type=button]").click();
    expect(values.val).toEqual({
      "amount-min": undefined,
      "amount-max": undefined,
      status: "paid",
    });
    expect(popover("amount").matches(":popover-open")).toBe(false);
  });

  it("the × of a badge removes the keys of its field", async () => {
    const { values, header, badge } = render({
      "dueDate-from": "2026-12-01",
      "dueDate-to": "2026-12-31",
      payee: "acme",
    });
    expect(badge("dueDate")).toBe("Dec 1, 2026 – Dec 31, 2026");
    const remove = header("dueDate").querySelector(".badge button");
    expect(remove.getAttribute("aria-label")).toBe(
      "Remove the Due date filter"
    );
    remove.click();
    expect(values.val).toEqual({
      "dueDate-from": undefined,
      "dueDate-to": undefined,
      payee: "acme",
    });
    await nextFrame();
    expect(badge("dueDate")).toBeUndefined();
  });

  it("Apply, or Enter, closes without submitting the page", () => {
    const { button, popover } = render();
    button("payee").click();
    const submit = new Event("submit", { cancelable: true });
    popover("payee").querySelector("form").dispatchEvent(submit);
    expect(submit.defaultPrevented).toBe(true);
    expect(popover("payee").matches(":popover-open")).toBe(false);
  });

  it("without options", () => {
    const { string } = dataFilter(context);
    const el = string({
      field: schema[0],
      filter: { values: () => ({}), set: () => {} },
    });
    expect(el.className).toContain("data-filter");
  });

  it("an invalid date in filter state does not throw while rendering the badge", () => {
    const { badge } = render({ "dueDate-from": "invalid" });
    expect(badge("dueDate")).toBeDefined();
  });

  it("editing a date or number input mid-entry does not clear incomplete input", async () => {
    const { button, field } = render({
      "dueDate-from": "2026-12-01",
      "amount-min": "100",
    });
    button("dueDate").click();
    const from = field("dueDate", "dueDate-from");
    from.focus();
    // Clearing a segment in a date input temporarily emits ""
    await userEvent.keyboard("{Backspace}");
    await nextFrame();
    await userEvent.keyboard("05");
    expect(from.value).toMatch(/^2026-(05-01|12-05)$/);

    button("amount").click();
    const min = field("amount", "amount-min");
    min.focus();
    // Replacing an existing number with "-" temporarily emits "" (badInput)
    await userEvent.keyboard("{ControlOrMeta>}a{/ControlOrMeta}-50");
    await nextFrame();
    expect(min.value).toBe("-50");
  });
});
