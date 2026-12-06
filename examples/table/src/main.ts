import { createContext } from "@grucloud/bau-ui/context";
import dataFilter, {
  filterRows,
  type Filter,
} from "@grucloud/bau-ui/dataFilter";
import dataTable from "@grucloud/bau-ui/dataTable";
import globalStyle from "@grucloud/bau-ui/globalStyle";
import { createInvoiceSchema, invoices } from "./invoices";

const context = createContext();
// The colors of bau-ui, light and dark: the chips of the statuses
globalStyle(context);
const { bau, css } = context;
const { main, h1 } = bau.tags;
const DataTable = dataTable(context);
const schema = createInvoiceSchema({ filters: dataFilter(context) });

// The filter of each field, set by the filters in the header; the rows
// passing it
const filter = bau.state<Filter>({});
const rows = bau.derive(() =>
  filterRows({ schema, rows: invoices, filter: filter.val })
);

const className = css`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
`;

document
  .getElementById("app")!
  .replaceChildren(
    main(
      { class: className },
      h1("Invoices"),
      DataTable({ label: "Invoices to pay", schema, rows, filter })
    )
  );
