// The invoices to pay, and the schema of their table.

import type dataFilter from "@grucloud/bau-ui/dataFilter";
import type { Schema } from "@grucloud/bau-ui/dataTable";

export type Invoice = {
  id: string;
  payee: string;
  amount: number;
  currency: "USD" | "EUR" | "GBP";
  dueDate: string;
  status: "paid" | "processing" | "unpaid";
};

// The columns, each with the filter of its type
export const createInvoiceSchema = ({
  filters,
}: {
  filters: ReturnType<typeof dataFilter>;
}): Schema => [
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
];

export const invoices: Invoice[] = [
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
];
