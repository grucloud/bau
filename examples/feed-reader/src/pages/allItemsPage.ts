import type { Context } from "@grucloud/bau-ui/context";
import { getViews } from "./views";

export default (context: Context) => () => getViews(context).AllItems();
