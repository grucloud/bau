import Bau from "@grucloud/bau";
import BauCss from "@grucloud/bau-css";

export type Context = {
  bau: ReturnType<typeof Bau>;
  tr: (text: string) => string;
  window: Window;
  config?: any;
  states?: any;
  rest?: any;
  stores?: any;
  // The controls of the alert stack of the app, set by the app
  alerts?: {
    add: (alert: {
      id?: string;
      Component: (props: { onRemove: () => void }) => HTMLElement;
    }) => void;
    remove: (alert: { id: string }) => void;
  };
  // Set by bau-router: location, navigate
  router?: any;
} & ReturnType<typeof BauCss>;

export function createContext(input?: any): Context;
