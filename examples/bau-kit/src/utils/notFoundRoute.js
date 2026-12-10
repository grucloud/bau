import { asyncView } from "../pages/asyncView";

// The page not found: the last route, for any other path
export const notFoundRoute = (context) => {
  const { tr } = context;
  const NotFound = asyncView({
    context,
    getModule: () => import("../pages/notFound"),
    Loader: () => "Loading",
  });
  return {
    path: ".*",
    action: () => ({
      title: () => tr("Page Not Found"),
      component: NotFound,
    }),
  };
};
