import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import themeSwitchGridItem from "./themeSwitch-grid-item.ts";

import themeSwitchDefault from "./themeSwitch-example-default.ts";
// @ts-ignore
import codeExampleDefault from "./themeSwitch-example-default.ts?raw";
import themeSwitchStorageKey from "./themeSwitch-example-storage-key.ts";
// @ts-ignore
import codeExampleStorageKey from "./themeSwitch-example-storage-key.ts?raw";

export const themeSwitchSpec = {
  title: "Theme Switch",
  package: "themeSwitch",
  description:
    "The themeSwitch component allows a user to switch between light and dark theme.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/themeSwitch/themeSwitch.js",
  importStatement: `import createSwitch from "@grucloud/bau-ui/themeSwitch";`,
  examples: [
    {
      title: "Default",
      description: "A simple themeSwitch.",
      code: codeExampleDefault,
      createComponent: themeSwitchDefault,
    },
    {
      title: "Custom storageKey",
      description: "A themeSwitch persisting the theme under a custom localStorage key.",
      code: codeExampleStorageKey,
      createComponent: themeSwitchStorageKey,
    },
  ],
  gridItem: themeSwitchGridItem,
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const ThemeSwitchExamples = () => PageExample(themeSwitchSpec);

  return { ThemeSwitchExamples };
};
