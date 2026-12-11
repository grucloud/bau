import dataFilter, {
  filterRows,
  type Filter,
  type FilterSource,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, {
  sortRows,
  type ColumnOrder,
  type ColumnWidths,
  type Schema,
  type SortSource,
} from "@grucloud/bau-ui/dataTable";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, a, span, small } = bau.tags;

  const filters = dataFilter(context);
  const { DataTable } = dataTable(context);
  const { Button } = button(context, {
    size: "sm",
    variant: "outline",
    color: "primary",
  });

  const invoices = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "GBP",
      dueDate: "2026-12-20",
      status: "processing",
    },
    {
      id: "INV-004",
      payee: "Initech Software",
      amount: 299,
      currency: "USD",
      dueDate: "2027-01-05",
      status: "unpaid",
    },
    {
      id: "INV-005",
      payee: "Umbrella Office",
      amount: 15320.5,
      currency: "EUR",
      dueDate: "2026-11-28",
      status: "paid",
    },
  ]);

  // Paid: processing until the bank confirms it
  const pay = (id: string) =>
    (invoices.val = invoices.val.map((invoice) =>
      invoice.id == id ? { ...invoice, status: "processing" } : invoice
    ));

  // The columns: the header, how each value is shown and filtered
  const schema: Schema = [
    {
      name: "payee",
      label: "Pay to",
      type: "string",
      filter: filters.string,
      // The payee, in a link to its invoice
      renderCell: ({ value, row }) => a({ href: `#${row.id}` }, value),
    },
    {
      name: "amount",
      label: "Amount",
      type: "number",
      filter: filters.number,
      // The label, and a note
      renderHeader: ({ field }) => span(field.label, " ", small("incl. tax")),
    },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
        { value: "GBP", label: "GBP" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date", filter: filters.date },
    {
      name: "status",
      label: "Status",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
    // Not in the rows: an action on each
    {
      name: "actions",
      label: "Actions",
      type: "string",
      sortable: false,
      renderCell: ({ row }) =>
        Button(
          {
            disabled: row.status != "unpaid",
            "aria-label": `Pay ${row.payee}`,
            onclick: () => pay(row.id),
          },
          "Pay"
        ),
    },
  ];

  // The values of the filters, in a state; an app may keep them in the
  // query of the url: ?status=paid
  const values = bau.state<Filter>({});
  const filter: FilterSource = {
    values: () => values.val,
    set: (changes) => (values.val = { ...values.val, ...changes }),
  };
  // The column sorted by, "-amount" descending
  const sorted = bau.state<string | undefined>(undefined);
  const sort: SortSource = {
    values: () => sorted.val,
    set: (value) => (sorted.val = value),
  };
  // The invoices passing the filters, sorted
  const rows = bau.derive(() =>
    sortRows({
      schema,
      rows: filterRows({ schema, rows: invoices.val, filter: values.val }),
      sort: sorted.val,
    })
  );

  // The order and the widths of the columns, kept in localStorage: moved
  // and resized again on reload. A server could keep them instead.
  const stored = <T>(key: string, initial: T) => {
    const state = bau.state<T>(
      JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
    );
    return {
      values: () => state.val,
      set: (value: T) => {
        state.val = value;
        localStorage.setItem(key, JSON.stringify(value));
      },
    };
  };
  const order: ColumnOrder = stored<string[]>("storybook:all-order", []);
  const widths: ColumnWidths = stored<Record<string, number>>(
    "storybook:all-widths",
    {}
  );

  const Example = () =>
    section(
      DataTable({
        label: "Invoices to pay",
        schema,
        rows,
        filter,
        order,
        widths,
        sort,
      })
    );

  return { Example };
};
