import type { AppContext } from "./context";

// A value kept in localStorage, read in a render with values(), changed with
// set(value). A REST API could keep it instead: set sending the value to the
// server, the state initialized from it.
export const stored = <T>({
  bau,
  key,
  initial,
}: {
  bau: AppContext["bau"];
  key: string;
  initial: T;
}) => {
  const state = bau.state<T>(
    JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
  );
  return {
    values: () => state.val,
    set: (value: T) => {
      state.val = value;
      localStorage.setItem(key, JSON.stringify(value));
    },
  };
};
