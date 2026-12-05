import { State } from "@grucloud/bau";

import { Context } from "@grucloud/bau-ui/context";

// Given as the last argument of the action: forward the signal to fetch, so
// that a run replaced by a newer one cancels its request
export type QueryOptions = { signal: AbortSignal };

type Query = {
  data: State<any>;
  error: State<any>;
  loading: State<boolean>;
  completed: State<boolean>;
  run: (...args: any[]) => any;
};

export default function (context: Context) {
  const { bau } = context;

  type UseQueryOptions = {
    initialState: any;
  };

  return function UseQuery(action: any, options?: UseQueryOptions): Query {
    const loading = bau.state(false);
    const completed = bau.state(false);
    const initialState = options?.initialState ?? "";
    const data = bau.state(initialState);
    const error = bau.state("");
    // The controller of the last run
    let controller: AbortController | undefined;

    // A new run aborts the previous one: its result, or its error, is
    // ignored, so the states always come from the last run. An aborted run
    // resolves to undefined.
    const run = async (...args: any[]) => {
      controller?.abort();
      const current = new AbortController();
      controller = current;
      try {
        error.val = "";
        loading.val = true;
        completed.val = false;

        const result = await action(...args, { signal: current.signal });
        if (current.signal.aborted) return;

        // Nothing returned: the initial state, a state set to undefined
        // reads undefined
        data.val = result ?? initialState;
        completed.val = true;
        loading.val = false;
        return result;
      } catch (exception: any) {
        if (current.signal.aborted) return;
        error.val = exception.message;
        completed.val = true;
        loading.val = false;

        throw exception;
      }
    };
    return { loading, data, error, completed, run };
  };
}
