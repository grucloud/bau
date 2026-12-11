import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import alertStackDefault from "./alertStack-example-default.ts";
// @ts-ignore
import codeExampleDefault from "./alertStack-example-default.ts?raw";

export const alertStackSpec = {
  title: "Alert Stack",
  package: "alertStack",
  description:
    "An alertStack displays alerts in a stack. alertStack(context) returns the stack and its controls: add() shows an alert, remove() takes one away.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/alertStack/alertStack.js",
  importStatement: `import alertStack from "@grucloud/bau-ui/alertStack";`,
  examples: [
    {
      title: "Default",
      description: "A simple alertStack.",
      code: codeExampleDefault,
      createComponent: alertStackDefault,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const AlertStackExamples = () => PageExample(alertStackSpec);

  return { AlertStackExamples };
};
