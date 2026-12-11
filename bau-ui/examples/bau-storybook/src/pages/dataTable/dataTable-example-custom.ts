import dataTable, { type Schema } from "@grucloud/bau-ui/dataTable";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, a, span, small } = bau.tags;

  const { DataTable } = dataTable(context);
  const { Button } = button(context, {
    size: "sm",
    variant: "outline",
    color: "primary",
  });

  const rows = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      status: "unpaid",
    },
  ]);

  // Paid: processing until the bank confirms it
  const pay = (id: string) =>
    (rows.val = rows.val.map((row) =>
      row.id == id ? { ...row, status: "processing" } : row
    ));

  const schema: Schema = [
    {
      name: "payee",
      label: "Pay to",
      type: "string",
      // The payee, in a link to its invoice
      renderCell: ({ value, row }) => a({ href: `#${row.id}` }, value),
    },
    {
      name: "amount",
      label: "Amount",
      type: "number",
      // The label, and a note
      renderHeader: ({ field }) => span(field.label, " ", small("incl. tax")),
    },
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
    // Not in the rows: an action on each
    {
      name: "actions",
      label: "Actions",
      type: "string",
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

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows }));

  return { Example };
};
