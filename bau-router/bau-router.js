// A lean router
const routeFullPath = (route, paths) => ({
  ...route,
  paths: [...paths, route.path],
});

const flatRoutes = ({ paths = [], routes }) =>
  routes.flatMap(({ children, ...route }) => {
    const newRoute = routeFullPath(route, paths);
    if (children) {
      return [
        newRoute,
        ...flatRoutes({
          paths: [...paths, route.path],
          routes: children,
        }),
      ];
    } else return newRoute;
  });

const buildRegEx = ({ paths }) => {
  const pattern = paths
    .map((path) => (path instanceof RegExp ? path.source : path))
    .map((path) => String.raw`\/${path}`)
    .join("");
  return new RegExp(`^${pattern}$`);
};

const LeanRouter = ({ routes = [], notFoundRoute }) => {
  const _routes = flatRoutes({ routes }).map((route) => ({
    ...route,
    regex: buildRegEx(route),
  }));

  return {
    resolve: ({ pathname }) => {
      const route = _routes.find(({ regex }) => regex.test(pathname));
      return route
        ? route.action({ match: pathname.match(route.regex) })
        : notFoundRoute;
    },
  };
};

// Whether a click on a link is a navigation within the app, handled by the
// router. The browser keeps the others:
// - a click already handled (preventDefault), not with the main button, or
//   with a modifier key (open in a new tab or window, download)
// - a link with a target other than _self, or a download attribute
// - a link to another origin, or with another scheme: mailto:, blob:...
// - a link to an anchor of the current page
export const isRouterLink = (event, anchor) => {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const target = anchor.getAttribute("target");
  if ((target && target !== "_self") || anchor.hasAttribute("download")) return false;
  const href = anchor.getAttribute("href");
  if (!href) return false;
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return false;
  }
  if (url.origin !== window.location.origin) return false;
  const samePage =
    url.pathname === window.location.pathname && url.search === window.location.search;
  return !(samePage && url.hash);
};

export default function Router({ routes, notFoundRoute, onLocationChange }) {
  let _location = { ...window.location };

  const updateLocation = (location) => {
    _location = { ...location };
  };

  const router = LeanRouter({
    routes,
    notFoundRoute,
  });

  window.addEventListener("popstate", (event) => {
    if (_location.pathname != event.target.location.pathname) {
      onLocationChange({ router });
    }
    updateLocation(event.target.location);
  });

  // pushState and replaceState: a change of path is a navigation
  const notifyOnPathChange = (method) =>
    new Proxy(method, {
      apply: (target, thisArg, argArray) => {
        target.apply(thisArg, argArray);
        if (_location.pathname != window.location.pathname) {
          onLocationChange({ router });
        }
        updateLocation(window.location);
      },
    });
  window.history.pushState = notifyOnPathChange(window.history.pushState);
  window.history.replaceState = notifyOnPathChange(window.history.replaceState);

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest?.("a");
    if (!anchor || !isRouterLink(event, anchor)) return;
    // Beware: anchor.href and anchor.getAttribute("href") are different !
    const href = anchor.getAttribute("href");
    history.pushState({}, null, href);
    updateLocation(window.location);
    if (!["?", "#"].includes(href[0])) {
      window.scrollTo({
        top: 0,
        left: 0,
      });
    }
    event.preventDefault();
  });
  onLocationChange({ router });
  return router;
}
