declare module "@grucloud/bau-ui/fileTree" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;
  type ReadonlyState<T> = import("@grucloud/bau").ReadonlyState<T>;

  export type FileStatus =
    | "added"
    | "modified"
    | "deleted"
    | "renamed"
    | "untracked";

  export type FileTreeEntry = {
    // The path of the file, its folders separated by "/"
    path: string;
    // Its git status, shown as a letter; none for a plain file tree
    status?: FileStatus;
  };

  export type FileTreeProps = {
    entries: FileTreeEntry[];
    // Called with the path of the file the user selected
    onSelect?: (path: string) => void;
    // The title of the header; "Files" by default
    title?: string;
  } & DefaultDesignProps &
    import("@grucloud/bau").PropsAll<HTMLDivElement>;

  export type FileTreeControl = {
    // The component; the control drives the last tree it created, and
    // keeps its folders and selection when it is created again
    FileTree: (props: FileTreeProps) => HTMLDivElement;
    // Selects a file: opens its folders, scrolls it into view
    select: (path: string) => void;
    // The path of the file selected
    selectedPath: ReadonlyState<string | null>;
    expandAll: () => void;
    collapseAll: () => void;
  };

  export default function (
    context: any,
    option?: ComponentOption
  ): FileTreeControl;
}
