// The list views, shared by the pages of the lists. Lazy calls the default
// export of a page module on each navigation: the components are created
// once.

import type { Context } from "@grucloud/bau-ui/context";
import createViews from "../ui/views";

let views: ReturnType<typeof createViews> | undefined;

export const getViews = (context: Context) => (views ??= createViews(context.stores.app));
