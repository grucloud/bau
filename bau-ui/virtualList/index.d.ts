declare module "@grucloud/bau-ui/virtualList" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;
  type ReadonlyState<T> = import("@grucloud/bau").ReadonlyState<T>;

  export type VirtualListProps<T = any> = {
    // The items, a state of an array
    items: ReadonlyState<T[]>;
    // The element of an item, given the item itself: a changed item is
    // replaced, items.val[i] = { ...item, done: true }, its row rendered again
    Item: (item: T, index: number) => HTMLElement;
    // The key of an item: its row is kept, with its state and focus, while it
    // stays in range; the index by default
    key?: (item: T, index: number) => unknown;
    // The height of a row in px, the same for all: the fastest. Without it,
    // the rows are measured once shown.
    itemHeight?: number;
    // The height of a row not measured yet; 40 by default
    estimatedItemHeight?: number;
    // Keeps the content in view still when the rows above it change height
    // (size), or when items are added or removed above it (data); a chat
    // stays at its end (end)
    anchor?: Anchor;
    // The rows rendered before and after those in view; 5 by default
    overscan?: number;
    // Called when the scroll comes near the end, to load the next page:
    // once, then again after it went away
    onEndReached?: () => void;
    // Called when the scroll comes near the start, to load older items
    onStartReached?: () => void;
    // How near, a fraction of the height of the view; 0.5 by default
    reachedThreshold?: number;
    // The tags of the list and of its rows, "ul" and "li" by default:
    // "tbody" and "tr" in a table
    listTag?: string;
    itemTag?: string;
    // The attributes of a row at index, of count, given its item;
    // aria-posinset and aria-setsize by default
    rowAttributes?: (
      index: number,
      count: number,
      item: T
    ) => Record<string, string | number>;
    // The content of the scroll around the list: a table with its header
    wrap?: (list: HTMLElement) => import("@grucloud/bau").ChildDom;
  } & DefaultDesignProps &
    import("@grucloud/bau").PropsAll<HTMLDivElement>;

  export type Anchor = {
    // The rows above the view change height; true by default
    size?: boolean;
    // Items added or removed above the view; false by default
    data?: boolean;
    // Opens at the end, and stays there while scrolled to it; "smooth":
    // follows the items added and the last row growing smoothly; false by
    // default
    end?: boolean | "smooth";
  };

  export type ScrollToIndexInput = {
    index: number;
    // Animated; false by default
    smooth?: boolean;
    // Where the item lands: 0 at the top, 0.5 in the middle, 1 at the bottom
    align?: number;
    // Moved up by these px
    offset?: number;
  };

  export type VirtualListControl = {
    // The component; the control drives the last list it created
    VirtualList: <T>(props: VirtualListProps<T>) => HTMLDivElement;
    // Resolved once the list is there, or the scroll stopped
    scrollToIndex: (input: ScrollToIndexInput) => Promise<void>;
    // Scrolls to offset px from the top: a position kept; resolved once there
    scrollToOffset: (input: {
      offset: number;
      smooth?: boolean;
    }) => Promise<void>;
    // Stops a smooth scroll where it is
    cancelScroll: () => void;
    // Where the item at index is, measured or estimated, in px
    itemLayout: (index: number) => { top: number; height: number };
    isAtStart: ReadonlyState<boolean>;
    isAtEnd: ReadonlyState<boolean>;
    // The scroll position in px
    scrollOffset: ReadonlyState<number>;
  };

  type Option = {
    key?: (item: any, index: number) => unknown;
    itemHeight?: number;
    estimatedItemHeight?: number;
    anchor?: Anchor;
    overscan?: number;
    reachedThreshold?: number;
  } & ComponentOption;

  export default function (context: any, option?: Option): VirtualListControl;
}
