import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import dataTableInvoices from "./dataTable-example-invoices.ts";
// @ts-ignore
import codeExampleInvoices from "./dataTable-example-invoices.ts?raw";

import dataTableSorted from "./dataTable-example-sorted.ts";
// @ts-ignore
import codeExampleSorted from "./dataTable-example-sorted.ts?raw";

import dataTableFiltered from "./dataTable-example-filtered.ts";
// @ts-ignore
import codeExampleFiltered from "./dataTable-example-filtered.ts?raw";

import dataTableCustom from "./dataTable-example-custom.ts";
// @ts-ignore
import codeExampleCustom from "./dataTable-example-custom.ts?raw";

import dataTableReordered from "./dataTable-example-reordered.ts";
// @ts-ignore
import codeExampleReordered from "./dataTable-example-reordered.ts?raw";

import dataTableResized from "./dataTable-example-resized.ts";
// @ts-ignore
import codeExampleResized from "./dataTable-example-resized.ts?raw";

import dataTableAll from "./dataTable-example-all.ts";
// @ts-ignore
import codeExampleAll from "./dataTable-example-all.ts?raw";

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
      title: "Sorted",
      description:
        'With sort, a click on the name of a column sorts the rows by it: ascending, descending, then not sorted, its aria-sort telling it. sort keeps the name of the column, "amount" or "-amount" descending; the rows are sorted with sortRows: numbers, ISO dates, texts in the order of the language, enums in the order of their values.',
      code: codeExampleSorted,
      createComponent: dataTableSorted,
    },
    {
      title: "Filtered",
      description:
        "Each field of the schema gives its filter, from dataFilter: a search input for a string, a min and a max for a number, a from and a to for a date, a checkbox per value for an enum. A button next to the name of the column opens it in a popover, with Clear and Apply; a badge shows its value. The rows are derived from the filter with filterRows; filter keeps the values, in a state or in the query of the url.",
      code: codeExampleFiltered,
      createComponent: dataTableFiltered,
    },
    {
      title: "Custom cells and headers",
      description:
        "renderCell, in a field, shows a cell in place of its value: here the payee in a link, and a Pay button in a column that is not in the rows. renderHeader shows a header in place of its label. The type still aligns the cell, the filter still reads the value.",
      code: codeExampleCustom,
      createComponent: dataTableCustom,
    },
    {
      title: "Reordered",
      description:
        "With order, a column is moved by dragging its name onto another header, or with Alt and an arrow on a focused header. order keeps the names of the columns: in a state, localStorage or on a server.",
      code: codeExampleReordered,
      createComponent: dataTableReordered,
    },
    {
      title: "Resized",
      description:
        "With widths, a column is resized by dragging the right edge of its header, or with Shift and an arrow on a focused header. widths keeps them in pixels, here in localStorage: the columns keep their widths on reload.",
      code: codeExampleResized,
      createComponent: dataTableResized,
    },
    {
      title: "All together",
      description:
        "The features together: sorting, filters in popovers, columns moved and resized, kept in localStorage, a link in a cell, a note in a header, and a Pay button changing the status of its invoice, the filtered rows following.",
      code: codeExampleAll,
      createComponent: dataTableAll,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const DataTableExamples = () => PageExample(dataTableSpec);

  return { DataTableExamples };
};
