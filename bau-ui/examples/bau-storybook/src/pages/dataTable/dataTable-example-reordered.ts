import dataTable, {
  type ColumnOrder,
  type Schema,
} from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { DataTable } = dataTable(context);

  // The columns: the header, and how each value is shown
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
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

  const rows = bau.state([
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
  ]);

  // The names of the columns, in their order: a header dragged onto another,
  // or moved with Alt and an arrow, sets them. Here in a state; an app may
  // keep them in localStorage, or on a server.
  const names = bau.state<string[]>([]);
  const order: ColumnOrder = {
    values: () => names.val,
    set: (value) => (names.val = value),
  };

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, order }));

  return { Example };
};
