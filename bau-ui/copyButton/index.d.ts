declare module "@grucloud/bau-ui/copyButton" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type CopyButtonProps = {
    // The text to copy, or a function returning it, read at the click
    text: string | (() => string);
    // The name of the button, "Copy" by default
    label?: string;
    // How long the button shows the result, in milliseconds, 2000 by default
    timeout?: number;
  } & DefaultDesignProps;

  type Component = import("../bau-ui").Component<
    CopyButtonProps,
    HTMLButtonElement
  >;

  export default function (
    context: any,
    option?: ComponentOption
  ): { CopyButton: Component };
}
