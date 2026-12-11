// The invoices, filtered and sorted by the query of the url:
// ?status=paid&amount-min=1000&sort=-amount
// Their columns moved and resized, kept in localStorage

import dataFilter, {
  filterRows,
  type FilterSource,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, {
  sortRows,
  type ColumnOrder,
  type ColumnWidths,
  type SortSource,
} from "@grucloud/bau-ui/dataTable";
import type { AppContext } from "../context";
import {
  createInvoiceSchema,
  generateInvoices,
  invoices as sample,
} from "../invoices";
import { stored } from "../stored";

export default function pageInvoices(context: AppContext) {
  const { bau, css, router } = context;
  const { main, h1 } = bau.tags;
  const { DataTable } = dataTable(context);
  const schema = createInvoiceSchema({ filters: dataFilter(context) });
  // Many invoices, generated, with ?count=500000; the sample otherwise
  const count = Number(router.location.val.search.count);
  const invoices = count ? generateInvoices(count) : sample;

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
  // The column sorted by, in the query too: ?sort=-amount
  const sort: SortSource = {
    values: () => router.location.val.search.sort,
    set: (value) =>
      router.navigate("", {
        search: (query) => ({ ...query, sort: value }),
        replace: true,
      }),
  };
  // The invoices passing the filters, sorted
  const rows = bau.derive(() => {
    const { search } = router.location.val;
    return sortRows({
      schema,
      rows: filterRows({ schema, rows: invoices, filter: search }),
      sort: search.sort,
    });
  });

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

  function PageInvoices() {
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
        sort,
      })
    );
  }

  return { PageInvoices };
}
