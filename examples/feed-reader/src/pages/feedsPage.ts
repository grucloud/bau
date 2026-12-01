import type { Context } from "@grucloud/bau-ui/context";
import createManage from "../ui/manage";

let Manage: ReturnType<typeof createManage> | undefined;

export default (context: Context) => (Manage ??= createManage(context.stores.app));
