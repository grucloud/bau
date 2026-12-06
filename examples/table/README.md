# Table

A table of invoices driven by a schema, with `dataTable` and `dataFilter` from
bau-ui: the header, how each value is shown and how it is filtered come from
the type of its field.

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
| `enum`   | its label; a chip when it has a `color` | a select of its `values`, or All       |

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

Each field of the schema gives its filter, from `dataFilter`; the table shows
them under the headers, and Clear in its caption. The filters set `filter`,
the filter of each field by name; the rows shown are derived from it:

```ts
const filters = dataFilter(context);
const schema: Schema = [
  { name: "payee", label: "Pay to", type: "string", filter: filters.string },
  // ...
];

const filter = bau.state<Filter>({});
const rows = bau.derive(() =>
  filterRows({ schema, rows: invoices, filter: filter.val }),
);

DataTable({ label: "Invoices to pay", schema, rows, filter });
```

A field without `filter` has an empty cell under its header. No rows: the
table tells it.

## The files

```
src/
  main.ts          the context, the page
  invoices.ts      the invoices, and their schema with its filters
e2e/table.spec.ts  the header, the values by type, the statuses, filtering
```
