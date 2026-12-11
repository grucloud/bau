declare module "@grucloud/bau-ui/alertStack" {
  type DefaultDesignProps = import("../constants").DefaultDesignProps;
  type ComponentOption = import("../bau-ui").ComponentOption;

  export type AlertStackProps = {} & DefaultDesignProps;

  type AlertStack = import("../bau-ui").Component<AlertStackProps>;

  // An alert: Component({ onRemove }) returns its element, onRemove for its
  // Close button; id names it, to remove or replace it
  export type AlertInput = {
    id?: string;
    Component: (props: { onRemove: () => void }) => HTMLElement;
  };

  // One stack: AlertStack renders it, add() shows an alert, remove() takes
  // one away
  export default function (
    context: any,
    options?: { limit?: number; deleteAfterDuration?: number } & ComponentOption
  ): {
    AlertStack: AlertStack;
    add: (alert: AlertInput) => void;
    remove: (alert: { id: string }) => void;
  };
}
