import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import tablePaginationSimple from "./tablePagination-example-simple.ts";
// @ts-ignore
import codeExampleSimple from "./tablePagination-example-simple.ts?raw";

import tablePaginationAsync from "./tablePagination-example-async.ts";
// @ts-ignore
import codeExampleAsync from "./tablePagination-example-async.ts?raw";

export const tablePaginationSpec = {
  title: "Table Pagination",
  package: "tablePagination",
  description:
    "The table pagination component shows the range of the rows displayed and the buttons going to the first, previous, next and last page.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/tablePagination/tablePagination.js",
  importStatement: `import tablePagination from "@grucloud/bau-ui/tablePagination";`,
  examples: [
    {
      title: "Simple",
      description: "The rows in memory, a page shown at a time.",
      code: codeExampleSimple,
      createComponent: tablePaginationSimple,
    },
    {
      title: "Asynchronous",
      description:
        "The rows of each page fetched when the page changes, a spinner while they load.",
      code: codeExampleAsync,
      createComponent: tablePaginationAsync,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const TablePaginationExamples = () => PageExample(tablePaginationSpec);

  return { TablePaginationExamples };
};
