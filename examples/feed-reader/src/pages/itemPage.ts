import type { Context } from "@grucloud/bau-ui/context";
import createReader from "../ui/reader";

let Reader: ReturnType<typeof createReader> | undefined;

export default (context: Context) => {
  Reader ??= createReader(context.stores.app);
  return ({ itemId }: { itemId: string }) => Reader!(itemId);
};
