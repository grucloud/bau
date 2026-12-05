import { asyncView } from "../pages/asyncView";

// The page not found: the last route, for any other path
export const notFoundRoute = (context) => {
  const NotFound = asyncView({
    context,
    getModule: () => import("../pages/notFound"),
    Loader: () => "Loading",
  });
  return {
    path: ".*",
    action: () => ({
      title: context.tr("Page Not Found"),
      component: NotFound,
    }),
  };
};
