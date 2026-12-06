import dataFilter, {
  filterRows,
  type Filter,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, { type Schema } from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const filters = dataFilter(context);
  const DataTable = dataTable(context);

  // The columns: the header, how each value is shown and filtered
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string", filter: filters.string },
    { name: "amount", label: "Amount", type: "number", filter: filters.number },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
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
  ];

  const invoices = [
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
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ];

  // The filter of each field, set by the filters in the header; the rows
  // passing it
  const filter = bau.state<Filter>({});
  const rows = bau.derive(() =>
    filterRows({ schema, rows: invoices, filter: filter.val })
  );

  return () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, filter }));
};
