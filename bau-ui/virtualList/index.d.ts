declare module "@grucloud/bau-ui/virtualList" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;
  type ReadonlyState<T> = import("@grucloud/bau").ReadonlyState<T>;

  export type VirtualListProps<T = any> = {
    // The items, a state of an array
    items: ReadonlyState<T[]>;
    // The element of an item
    Item: (item: T, index: number) => HTMLElement;
    // The height of a row in px, the same for all; 40 by default
    itemHeight?: number;
    // The rows rendered before and after those in view; 5 by default
    overscan?: number;
  } & DefaultDesignProps &
    import("@grucloud/bau").PropsAll<HTMLDivElement>;

  type Option = {
    itemHeight?: number;
    overscan?: number;
  } & ComponentOption;

  export default function (
    context: any,
    option?: Option
  ): <T>(props: VirtualListProps<T>) => HTMLDivElement;
}
