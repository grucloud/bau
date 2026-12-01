import type { Context } from "@grucloud/bau-ui/context";
import { getViews } from "./views";

// No category: the feeds without one
export default (context: Context) =>
  ({ category = "" }: { category?: string }) =>
    getViews(context).Category(category);
