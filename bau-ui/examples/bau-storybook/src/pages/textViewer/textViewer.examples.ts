import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import textViewerLog from "./textViewer-log.ts";
// @ts-ignore
import codeExampleLog from "./textViewer-log.ts?raw";
import textViewerWrap from "./textViewer-wrap.ts";
// @ts-ignore
import codeExampleWrap from "./textViewer-wrap.ts?raw";

export const textViewerSpec = {
  title: "Text Viewer",
  package: "textViewer",
  description:
    "The text viewer shows a large text, a file or a log, its lines numbered. Only the lines in view are in the page. Copy all copies the whole text.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/textViewer/textViewer.js",
  importStatement: `import textViewer from "@grucloud/bau-ui/textViewer";`,
  examples: [
    {
      title: "Large log",
      description:
        "100,000 lines, scrolled sideways when long. The factory returns the viewer and its control: revealLine scrolls to a line and highlights it.",
      code: codeExampleLog,
      createComponent: textViewerLog,
    },
    {
      title: "Wrapped lines",
      description: "Long lines wrapped, each line as tall as its text.",
      code: codeExampleWrap,
      createComponent: textViewerWrap,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const TextViewerExamples = () => PageExample(textViewerSpec);

  return { TextViewerExamples };
};
