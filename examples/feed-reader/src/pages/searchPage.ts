import type { Context } from "@grucloud/bau-ui/context";
import { getViews } from "./views";

export default (context: Context) =>
  ({ query = "" }: { query?: string }) => {
    // The search box shows the query of the url, unless the user is typing in it
    const input = context.window.document.getElementById("search-input") as HTMLInputElement | null;
    if (input && context.window.document.activeElement != input) input.value = query;
    return getViews(context).Search(query);
  };
