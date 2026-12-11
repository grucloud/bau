declare module "@grucloud/bau-ui/toggle" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type ToggleProps = {
    // Pressed or not: the toggle follows it, a boolean, a state or a function
    // reading states. Without it, the toggle is pressed and released by itself.
    selected?:
      | boolean
      | import("@grucloud/bau").StateView<boolean>
      | (() => boolean);
  } & DefaultDesignProps;

  type Component = import("../bau-ui").Component<
    ToggleProps,
    HTMLButtonElement
  >;

  export default function (
    context: any,
    option?: ComponentOption
  ): { Toggle: Component };
}
