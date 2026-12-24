import { all, get, objOf, pipe, tryCatch } from "riocuru";
import createContext from "@grucloud/bausaurus-core/context";
import { mountApp } from "@grucloud/bausaurus-core/utils.js";
import { createDocAppProp } from "@grucloud/bausaurus-theme-classic/DocApp.js";
import { App } from "./App.js";
import { navBarTree } from "./navBarTree.js";

const context = createContext({ window, config: { base: "/" } });

const loadDocs = tryCatch(
  pipe(
    all({
      DocApp: pipe(App, get("DocApp")),
      props: pipe(objOf("context"), createDocAppProp),
    }),
    ({ DocApp, props }) => DocApp({ ...props, navBarTree }),
    mountApp
  ),
  (error) => {
    console.error("Error: ", error);
    console.error("pathname", location.pathname);
    // TODO display an error on screen
  }
);

loadDocs(context);
