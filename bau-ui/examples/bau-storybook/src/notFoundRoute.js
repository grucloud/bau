// The page not found: the last route, for any other path
export const notFoundRoute = (context) => {
  const { bau, tr } = context;
  const { div } = bau.tags;
  return {
    path: ".*",
    action: () => ({
      title: () => tr("Page Not Found"),
      component: () => div("Not Found"),
    }),
  };
};
