import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import virtualListDefault from "./virtualList-example-default.ts";
// @ts-ignore
import codeExampleDefault from "./virtualList-example-default.ts?raw";
import virtualListScrollToIndex from "./virtualList-scroll-to-index.ts";
// @ts-ignore
import codeExampleScrollToIndex from "./virtualList-scroll-to-index.ts?raw";
import virtualListVariableHeight from "./virtualList-variable-height.ts";
// @ts-ignore
import codeExampleVariableHeight from "./virtualList-variable-height.ts?raw";
import virtualListChat from "./virtualList-chat.ts";
// @ts-ignore
import codeExampleChat from "./virtualList-chat.ts?raw";

export const virtualListSpec = {
  title: "Virtual List",
  package: "virtualList",
  description:
    "The virtual list component displays a long list: only the rows in view, and a few around, are in the page. The rows have the same height, or are measured once shown.",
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
    {
      title: "Scroll to an item",
      description:
        "The factory returns the component and its control: scrollToIndex scrolls to an item, the isAtEnd and scrollOffset states show where the list is scrolled.",
      code: codeExampleScrollToIndex,
      createComponent: virtualListScrollToIndex,
    },
    {
      title: "Rows of different heights",
      description:
        "Without itemHeight, the rows are measured once shown. With anchor.data, the messages in view stay still when older ones are added above.",
      code: codeExampleVariableHeight,
      createComponent: virtualListVariableHeight,
    },
    {
      title: "Chat thread",
      description:
        "A thread of 10,000 messages, with code and tool calls. With anchor.end, it opens at the end and follows the reply streamed; older messages load when scrolled near the top, without moving the view. The time of each update is shown.",
      code: codeExampleChat,
      createComponent: virtualListChat,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const VirtualListExamples = () => PageExample(virtualListSpec);

  return { VirtualListExamples };
};
