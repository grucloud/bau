declare module "@grucloud/bau-ui/modal" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type ModalProps = {
    id?: string;
  } & DefaultDesignProps;

  type Component = import("../bau-ui").Component<ModalProps, HTMLDialogElement>;

  // One dialog: Modal renders it, open() shows it once bau has rendered the
  // states changed before, close() closes it.
  export type ModalControl = {
    Modal: Component;
    open: () => void;
    close: () => void;
  };

  export default function (
    context: any,
    option?: ComponentOption
  ): ModalControl;
}
