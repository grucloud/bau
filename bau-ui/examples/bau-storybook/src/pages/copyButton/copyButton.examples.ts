import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import copyButtonMessage from "./copyButton-message.ts";
// @ts-ignore
import codeExampleMessage from "./copyButton-message.ts?raw";
import copyButtonCode from "./copyButton-code.ts";
// @ts-ignore
import codeExampleCode from "./copyButton-code.ts?raw";

export const copyButtonSpec = {
  title: "Copy Button",
  package: "copyButton",
  description:
    "The copy button copies a text to the clipboard. Its icon shows the result for a while, and the screen readers announce it.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/copyButton/copyButton.js",
  importStatement: `import copyButton from "@grucloud/bau-ui/copyButton";`,
  examples: [
    {
      title: "Message",
      description:
        "Copies a chat message, the button shown when the message is hovered or focused.",
      code: codeExampleMessage,
      createComponent: copyButtonMessage,
    },
    {
      title: "Code block",
      description:
        "Copies a code block. The text can be a function, read at the click.",
      code: codeExampleCode,
      createComponent: copyButtonCode,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const CopyButtonExamples = () => PageExample(copyButtonSpec);

  return { CopyButtonExamples };
};
