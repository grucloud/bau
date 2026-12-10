import { type Context } from "@grucloud/bau-ui/context";

// The page not found: the last route, for any other path
export const notFoundRoute = (context: Context) => {
  const { bau, tr } = context;
  const { div } = bau.tags;
  return {
    path: ".*",
    action: () => ({
      title: () => `${tr("Page Not Found")} - GruCloud`,
      component: () => div("Not Found"),
    }),
  };
};
