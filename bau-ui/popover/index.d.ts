declare module "@grucloud/bau-ui/popover" {
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type PopoverProps = {
    // The element it opens under
    triggerEl: HTMLElement;
    // What it shows
    contentEl: HTMLElement;
    // Closed by Escape, a click outside or close()
    onClose?: () => void;
  };

  type Component = import("../bau-ui").Component<
    PopoverProps,
    HTMLDialogElement
  >;

  // One popover: Popover renders it, open() shows it under its trigger,
  // close() closes it.
  export type PopoverControl = {
    Popover: Component;
    open: () => void;
    close: () => void;
  };

  export default function (
    context: any,
    option?: ComponentOption
  ): PopoverControl;
}
