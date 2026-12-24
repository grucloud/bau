import {
  all,
  and,
  callProp,
  eq,
  get,
  not,
  pipe,
  switchCase,
  tryCatch,
  when,
} from "riocuru";

import { docPath } from "./constants.js";
import { inBrowser, pathFromLocation, isProd } from "./utils.js";

// In production, the promise of the hash of each page by its pathname
const state = { hashMap: undefined };

const jsAssetFileFromHref = pipe(
  all({
    base: get("context.config.base"),
    pathname: pipe(get("nextPage"), pathFromLocation),
    hashMap: () => state.hashMap,
  }),
  switchCase(
    ({ hashMap, pathname }) => hashMap?.[pathname],
    ({ base, hashMap, pathname }) =>
      `${base}assets${pathname}.md-${hashMap[pathname]}.js`,
    get("hashMap"),
    ({ pathname }) => `/assets${pathname}.md.js`,
    ({ pathname }) => `${pathname}.md`
  )
);

const importFile = (jsFile) => import(/* @vite-ignore */ jsFile);

const createNotFoundContent = ({ context, pageNotFound }) =>
  pipe(context, pageNotFound, ({ NotFound }) => ({
    contentHtml: NotFound().outerHTML,
    toc: "{}",
    breadcrumbs: [],
    paginationNav: {},
  }));

export const loadContent = tryCatch(
  pipe(jsAssetFileFromHref, importFile),
  (...[error, param]) =>
    pipe(
      param,
      switchCase(get("pageNotFound"), createNotFoundContent, () =>
        Promise.reject(error)
      )
    )
);

const fetchFile = (url) => fetch(url);

const fetchHashMap = tryCatch(
  pipe(({ base }) => `${base}docs/hashmap.json`, fetchFile, callProp("json")),
  () => undefined
);

const isRelativeHref = and(
  Boolean,
  not(callProp("startsWith", "http")),
  not(callProp("startsWith", "#"))
);

const isDocLink = and(
  eq(get("tagName"), "A"),
  pipe(get("href"), callProp("includes", docPath)),
  pipe(callProp("getAttribute", "href"), isRelativeHref)
);

const navigate =
  ({ window, onLocationChange, event }) =>
  (nextPage) => {
    window.history.pushState({}, null, nextPage);
    window.scrollTo({ top: 0, left: 0 });
    event.preventDefault();
    onLocationChange({ nextPage });
  };

const onClick = ({ window, onLocationChange }) =>
  when(pipe(get("target"), isDocLink), (event) =>
    pipe(
      event,
      // target.href contains the resolved path
      get("target.href"),
      callProp("replace", ".md", ""),
      navigate({ window, onLocationChange, event })
    )
  );

export const createRouter = (...[{ window, config }, { onLocationChange }]) => {
  pipe(
    config,
    when(and(inBrowser, isProd), (config) => {
      state.hashMap = fetchHashMap(config);
    })
  );

  window.addEventListener("popstate", () =>
    onLocationChange({ nextPage: window.location.pathname })
  );

  window.addEventListener("click", onClick({ window, onLocationChange }));
};
