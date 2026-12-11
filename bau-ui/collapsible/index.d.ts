declare module "@grucloud/bau-ui/collapsible" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type CollapsibleProps = {
    // The header, always shown: a button in it, or the header itself, opens
    // and closes the content
    Header: () => import("@grucloud/bau").ChildDom;
    Content?: () => import("@grucloud/bau").ChildDom;
    // Open at first
    expanded?: boolean;
    // Open or closed, a state of the caller
    openState?: import("@grucloud/bau").State<boolean>;
    // Called when the user opens or closes it
    onToggle?: (input: { open: boolean }) => void;
  } & DefaultDesignProps;

  type Component = import("../bau-ui").Component<CollapsibleProps>;

  export default function (
    context: any,
    option?: ComponentOption
  ): { Collapsible: Component };
}
