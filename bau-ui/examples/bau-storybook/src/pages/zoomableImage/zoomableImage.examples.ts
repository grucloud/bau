import { Context } from "@grucloud/bau-ui/context";

import pageExample from "../pageExample.ts";

import zoomableImageChart from "./zoomableImage-chart.ts";
// @ts-ignore
import codeExampleChart from "./zoomableImage-chart.ts?raw";

export const zoomableImageSpec = {
  title: "Zoomable Image",
  package: "zoomableImage",
  description:
    "The zoomable image fits an image in its frame. A click zooms in at its point, or back to fit; ctrl and the wheel or a pinch of the trackpad zoom, the mouse drags it. With the keyboard: Enter, + and -, 0 to fit, the arrows scroll.",
  sourceCodeUrl:
    "https://github.com/grucloud/bau/blob/main/bau-ui/zoomableImage/zoomableImage.js",
  importStatement: `import zoomableImage from "@grucloud/bau-ui/zoomableImage";`,
  examples: [
    {
      title: "Chart",
      description: "A chart of 1600 x 1000 px: its labels read once zoomed.",
      code: codeExampleChart,
      createComponent: zoomableImageChart,
    },
  ],
};

export default (context: Context) => {
  const { PageExample } = pageExample(context);
  const ZoomableImageExamples = () => PageExample(zoomableImageSpec);

  return { ZoomableImageExamples };
};
