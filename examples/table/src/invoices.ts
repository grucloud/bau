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

// count invoices, the same each time, to try the table with many rows:
// ?count=500000
export const generateInvoices = (count: number): Invoice[] => {
  const payees = invoices.map(({ payee }) => payee);
  const currencies: Invoice["currency"][] = ["USD", "EUR", "GBP"];
  const statuses: Invoice["status"][] = ["paid", "processing", "unpaid"];
  const day = 24 * 60 * 60 * 1000;
  const start = Date.UTC(2026, 0, 1);
  return Array.from({ length: count }, (_, index) => ({
    id: `INV-${index + 1}`,
    payee: `${payees[index % payees.length]} ${index + 1}`,
    amount: ((index * 7919) % 100000) / 10,
    currency: currencies[index % 3],
    dueDate: new Date(start + ((index * 37) % 730) * day)
      .toISOString()
      .slice(0, 10),
    status: statuses[(index * 5) % 3],
  }));
};
