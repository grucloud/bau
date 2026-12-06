import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import dataTableInvoices from "./dataTable-example-invoices.ts";
// @ts-ignore
import codeExampleInvoices from "./dataTable-example-invoices.ts?raw";

import dataTableFiltered from "./dataTable-example-filtered.ts";
// @ts-ignore
import codeExampleFiltered from "./dataTable-example-filtered.ts?raw";

export const dataTableSpec = {
  title: "Data Table",
  package: "dataTable",
  description:
    "The data table shows rows from a schema: a header per field, and each value by the type of its field. A string as is, a number with two decimals aligned to the right, an ISO date in the language of the browser, an enum by its label, in a chip when it has a color.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/dataTable/dataTable.js",
  importStatement: `import dataTable from "@grucloud/bau-ui/dataTable";`,
  examples: [
    {
      title: "Invoices",
      description: "Invoices to pay, their status in a colored chip.",
      code: codeExampleInvoices,
      createComponent: dataTableInvoices,
    },
    {
      title: "Filtered",
      description:
        "Each field of the schema gives its filter, from dataFilter: a search input for a string, a min and a max for a number, a from and a to for a date, a select for an enum. The table shows them under the headers, Clear in the caption; the rows are derived from the filter with filterRows.",
      code: codeExampleFiltered,
      createComponent: dataTableFiltered,
    },
  ],
};

export default (context: Context) => {
  const PageExample = pageExample(context);
  return () => PageExample(dataTableSpec);
};
