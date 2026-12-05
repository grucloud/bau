import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import virtualListGridItem from "./virtualList-grid-item.ts";

import virtualListDefault from "./virtualList-example-default.ts";
// @ts-ignore
import codeExampleDefault from "./virtualList-example-default.ts?raw";

export const virtualListSpec = {
  title: "Virtual List",
  package: "virtualList",
  description:
    "The virtual list component displays a long list: only the rows in view, and a few around, are in the page. The rows have the same height.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/virtualList/virtualList.js",
  importStatement: `import virtualList from "@grucloud/bau-ui/virtualList";`,
  examples: [
    {
      title: "Default",
      description:
        "A list of 10,000 items, scrolled with the mouse or the keyboard.",
      code: codeExampleDefault,
      createComponent: virtualListDefault,
    },
  ],
  gridItem: virtualListGridItem,
};

export default (context: Context) => {
  const PageExample = pageExample(context);
  return () => PageExample(virtualListSpec);
};
