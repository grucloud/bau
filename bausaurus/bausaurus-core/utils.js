import { all, append, callProp, identity, pipe, when } from "riocuru";

export const inBrowser = () => Boolean(globalThis.document);
export const isProd = () => __BAUSAURUS_SITE_DATA__.prod;

const removeOrigin = pipe(
  all({ href: identity, origin: () => window.location.origin }),
  ({ href, origin }) => href.replace(origin, "")
);

export const pathFromLocation = pipe(
  when(callProp("endsWith", "/"), append("index")),
  removeOrigin
);

const getApp = () => document.getElementById("app");
export const mountApp = (el) => getApp()?.replaceChildren(el);
