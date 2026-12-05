declare module "@grucloud/bau-ui/textViewer" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type TextViewerProps = {
    // The text shown, its lines virtualized: a large file, a log
    text: string;
    // The title of the header, a file name for instance
    title?: string;
    // Long lines wrapped, rather than scrolled sideways; false by default
    wrap?: boolean;
  } & DefaultDesignProps &
    import("@grucloud/bau").PropsAll<HTMLDivElement>;

  export type TextViewerControl = {
    // The component; the control drives the last viewer it created
    TextViewer: (props: TextViewerProps) => HTMLDivElement;
    // Scrolls to a line, from 1, in the middle of the view, and highlights
    // it; resolved once there
    revealLine: (input: { line: number; smooth?: boolean }) => Promise<void>;
  };

  export default function (
    context: any,
    option?: ComponentOption
  ): TextViewerControl;
}
