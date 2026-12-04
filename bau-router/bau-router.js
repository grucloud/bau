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
// - an absolute url, even to the same origin: http://, mailto:, blob:...
//   The app gives one for a page served by the server, like a social login
//   at /api/v1/auth/github
// - a link to another origin: //example.com
// - a link to an anchor of the current page
// The anchor gives the parts of its url, resolved by the browser; an invalid
// url has no origin.

// A url starting with a scheme: http:, mailto:, blob:... After the spaces and
// control characters, as the browser strips them first
const absoluteUrl = /^[\0-\x20]*[a-z][a-z\d+.-]*:/i;

export const isRouterLink = (event, anchor) => {
  const { defaultPrevented, button, metaKey, ctrlKey, shiftKey, altKey } = event;
  if (defaultPrevented || button || metaKey || ctrlKey || shiftKey || altKey) return false;
  const href = anchor.getAttribute("href");
  const { target, origin, pathname, search, hash } = anchor;
  const { location } = window;
  return (
    !!href &&
    !absoluteUrl.test(href) &&
    (!target || target == "_self") &&
    !anchor.hasAttribute("download") &&
    origin == location.origin &&
    !(hash && pathname == location.pathname && search == location.search)
  );
};

export default function Router({ routes, notFoundRoute, onLocationChange }) {
  // The path of the last navigation. Not a copy of window.location: its
  // properties are not always its own (happy-dom), a spread copies nothing.
  let _pathname = window.location.pathname;

  // A change of path is a navigation; the path is updated first, in case
  // onLocationChange navigates again (a redirect)
  const notifyOnPathChange = () => {
    if (_pathname == window.location.pathname) return;
    _pathname = window.location.pathname;
    onLocationChange({ router });
  };

  const router = LeanRouter({
    routes,
    notFoundRoute,
  });

  window.addEventListener("popstate", notifyOnPathChange);

  // pushState and replaceState
  const watch = (method) =>
    new Proxy(method, {
      apply: (target, thisArg, argArray) => {
        target.apply(thisArg, argArray);
        notifyOnPathChange();
      },
    });
  window.history.pushState = watch(window.history.pushState);
  window.history.replaceState = watch(window.history.replaceState);

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest?.("a");
    if (!anchor || !isRouterLink(event, anchor)) return;
    // Beware: anchor.href and anchor.getAttribute("href") are different !
    const href = anchor.getAttribute("href");
    history.pushState({}, null, href);
    // Another query of the same page keeps the scroll. A link to an anchor of
    // the current page, "#section", is left to the browser by isRouterLink
    if (href[0] != "?") {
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
