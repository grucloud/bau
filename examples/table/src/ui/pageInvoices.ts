// The invoices, filtered by the query of the url: ?status=paid&amount-min=1000
// Their columns moved and resized, kept in localStorage

import dataFilter, {
  filterRows,
  type FilterSource,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, {
  type ColumnOrder,
  type ColumnWidths,
} from "@grucloud/bau-ui/dataTable";
import type { AppContext } from "../context";
import { createInvoiceSchema, invoices } from "../invoices";
import { stored } from "../stored";

export default function pageInvoices(context: AppContext) {
  const { bau, css, router } = context;
  const { main, h1 } = bau.tags;
  const DataTable = dataTable(context);
  const schema = createInvoiceSchema({ filters: dataFilter(context) });

  // The values of the filters are the query: a link opens the invoices
  // filtered; a change replaces the entry of the history
  const filter: FilterSource = {
    values: () => router.location.val.search,
    set: (changes) =>
      router.navigate("", {
        search: (query) => ({ ...query, ...changes }),
        replace: true,
      }),
  };
  const rows = bau.derive(() =>
    filterRows({ schema, rows: invoices, filter: router.location.val.search })
  );

  // The order and the widths of the columns, kept in localStorage
  const order: ColumnOrder = stored({
    bau,
    key: "invoices:column-order",
    initial: [] as string[],
  });
  const widths: ColumnWidths = stored({
    bau,
    key: "invoices:column-widths",
    initial: {},
  });

  const className = css`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  `;

  return function PageInvoices() {
    return main(
      { class: className },
      h1("Invoices"),
      DataTable({
        label: "Invoices to pay",
        schema,
        rows,
        filter,
        order,
        widths,
      })
    );
  };
}
