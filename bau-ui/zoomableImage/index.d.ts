declare module "@grucloud/bau-ui/zoomableImage" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type ZoomableImageProps = {
    src: string;
    // The text of the image, and the name of its frame
    alt: string;
  } & DefaultDesignProps;

  type Component = import("../bau-ui").Component<
    ZoomableImageProps,
    HTMLDivElement
  >;

  export default function (
    context: any,
    option?: ComponentOption
  ): { ZoomableImage: Component };
}
