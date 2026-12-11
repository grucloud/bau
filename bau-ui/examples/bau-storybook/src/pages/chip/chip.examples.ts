import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import chipGridItem from "./chip-grid-item.ts";

import chipDefault from "./chip-example-default.ts";
// @ts-ignore
import codeExampleDefault from "./chip-example-default.ts?raw";

import chipCustom from "./chip-example-custom.ts";
// @ts-ignore
import codeExampleCustom from "./chip-example-custom.ts?raw";

export const chipSpec = {
  title: "Chip",
  package: "chip",
  description:
    "The chip component displays text that needs to stand out and get noticed. ",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/chip/chip.js",
  importStatement: `import chip from "@grucloud/bau-ui/chip";`,
  examples: [
    {
      title: "Default",
      description: "A simple chip.",
      code: codeExampleDefault,
      createComponent: chipDefault,
    },
    {
      title: "Custom",
      description: "A custom chip.",
      code: codeExampleCustom,
      createComponent: chipCustom,
    },
  ],
  gridItem: chipGridItem,
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const ChipExamples = () => PageExample(chipSpec);

  return { ChipExamples };
};
