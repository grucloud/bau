# Table

A table of invoices driven by a schema, with `dataTable` and `dataFilter` from
bau-ui: the header, how each value is shown and how it is filtered come from
the type of its field. The filters and the sort are kept in the query of the url; the
columns can be moved and resized, their order and widths kept in localStorage.

```sh
pnpm dev
pnpm test:e2e
```

## The schema

A field has a `name`, the key of the value in a row, a `label`, the header of
its column, and a `type`:

| Type     | Shown as                                | Filtered by                            |
| -------- | --------------------------------------- | -------------------------------------- |
| `string` | the text                                | a text input, the values containing it |
| `number` | two decimals, aligned to the right      | a min and a max                        |
| `date`   | an ISO date, "Dec 15, 2026", in `time`  | a from and a to, included              |
| `enum`   | its label; a chip when it has a `color` | a checkbox per value, several chosen   |

```ts
export const invoiceSchema: Schema = [
  { name: "payee", label: "Pay to", type: "string" },
  { name: "amount", label: "Amount", type: "number" },
  { name: "currency", label: "Currency", type: "enum", values: [...] },
  { name: "dueDate", label: "Due date", type: "date" },
  {
    name: "status",
    label: "Status",
    type: "enum",
    values: [
      { value: "paid", label: "Paid", color: "success" },
      { value: "processing", label: "Processing", color: "warning" },
      { value: "unpaid", label: "Unpaid", color: "danger" },
    ],
  },
];
```

## Filtering

Each field of the schema gives its filter, from `dataFilter`. A square button
next to the name of its column opens it in a popover, with Clear and Apply;
a badge shows its value once set. The rows are filtered as typed; Apply, or
Enter, closes the popover.

The values of the filters are the query of the url, `?status=paid,unpaid&amount-min=1000`:
a link opens the invoices filtered, and a change replaces the entry of the
history. `filter` reads and changes them; the rows are derived from them:

```ts
const filters = dataFilter(context);
const schema: Schema = [
  { name: "payee", label: "Pay to", type: "string", filter: filters.string },
  // ...
];

const filter: FilterSource = {
  values: () => router.location.val.search,
  set: (changes) =>
    router.navigate("", {
      search: (query) => ({ ...query, ...changes }),
      replace: true,
    }),
};
const rows = bau.derive(() =>
  filterRows({ schema, rows: invoices, filter: router.location.val.search }),
);
```

No rows: the table tells it.

## Sorting

A click on the name of a column sorts the invoices by it: ascending,
descending, then not sorted; its `aria-sort` tells it. The sort is in the
query too, `?sort=-amount`, the name of the column, with a `-` descending.
`sortRows` sorts by type: numbers, ISO dates, texts in the order of the
language, the values of an enum in the order of the schema; no value last.

```ts
const sort: SortSource = {
  values: () => router.location.val.search.sort,
  set: (value) =>
    router.navigate("", {
      search: (query) => ({ ...query, sort: value }),
      replace: true,
    }),
};
const rows = bau.derive(() => {
  const { search } = router.location.val;
  return sortRows({
    schema,
    rows: filterRows({ schema, rows: invoices, filter: search }),
    sort: search.sort,
  });
});
```

A field with `sortable: false`, an action, is not sorted.

## Moving and resizing the columns

A column is moved by dragging its name onto another header, or with Alt and
an arrow on a focused header. It is resized by dragging the right edge of its
header, or with Shift and an arrow. The table does not know where they are
kept: `order` gives the names of the columns, `widths` their widths in
pixels, each with `values()` and `set()`. Here both are in localStorage,
with `stored`; a REST API could keep them instead, without changing the
table.

```ts
const order = stored({
  bau,
  key: "invoices:column-order",
  initial: [] as string[],
});
const widths = stored({ bau, key: "invoices:column-widths", initial: {} });

DataTable({
  label: "Invoices to pay",
  schema,
  rows,
  filter,
  sort,
  order,
  widths,
});
```

## Many invoices

`?count=50000` shows 50,000 generated invoices. The table renders the rows in
view only, in the virtual list of bau-ui, each row measured once shown: about
20 rows in the page, whatever their number, and a row as high as its content.
Sorting and filtering then cost what `sortRows` and `filterRows` cost, a few
tens of milliseconds for 50,000 rows. The scroll is as high as the table,
`--data-table-height` at most, 70vh by default.

| 50,000 rows      | All the rows rendered | In view only |
| ---------------- | --------------------- | ------------ |
| Shown in         | 3.1 s                 | 0.18 s       |
| DOM nodes        | 1.3 M                 | 510          |
| Sorted           | 2.5 s                 | 39 ms        |
| Filtered         | 0.9 s                 | 37 ms        |
| Memory, Chromium | 2.5 GB                | 0.3 GB       |

## The files

```
src/
  main.ts              the context, the router
  context.ts           AppContext: the context with the router
  invoices.ts          the invoices, and their schema with its filters
  stored.ts            a value kept in localStorage
  ui/pageInvoices.ts   the table: its filters in the query, its columns stored
e2e/table.spec.ts      the values by type, filtering, sorting, the query,
                       moving and resizing the columns
```
