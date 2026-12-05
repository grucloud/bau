import { type Context } from "@grucloud/bau-ui/context";

// The page not found: the last route, for any other path
export const notFoundRoute = (context: Context) => {
  const { div } = context.bau.tags;
  return {
    path: ".*",
    action: () => ({
      title: context.tr("Page Not Found"),
      component: () => div("Not Found"),
    }),
  };
};
