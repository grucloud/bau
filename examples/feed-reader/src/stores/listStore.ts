import type { Context } from "@grucloud/bau-ui/context";

export type LastList = { href: string; title: string; ids: string[] };

// The last list shown, for the previous / next and back links of the reader
export default function listStore(context: Context) {
  const { bau, config } = context;
  return {
    last: bau.state<LastList>({ href: `${config.base}/all`, title: "All items", ids: [] }),
  };
}

export type ListStore = ReturnType<typeof listStore>;
