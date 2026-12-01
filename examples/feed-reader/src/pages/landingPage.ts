import type { Context } from "@grucloud/bau-ui/context";
import createLanding from "../ui/landing";

let Landing: ReturnType<typeof createLanding> | undefined;

export default (context: Context) => (Landing ??= createLanding(context.stores.app));
