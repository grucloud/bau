import assert from "node:assert";
import { eq, flatMap, get, pipe, pluck, switchCase, tap } from "riocuru";
import { filenameToHref } from "./utils.js";

// The data of the nodes from the top of the tree to the page
const findBreadcrumbs = ({ nodes = [], hrefToMatch }) =>
  switchCase(
    eq(get("data.href"), hrefToMatch),
    () => pipe(nodes, pluck("data")),
    get("children"),
    pipe(
      get("children"),
      flatMap((node) =>
        pipe(node, findBreadcrumbs({ nodes: [...nodes, node], hrefToMatch }))
      )
    ),
    () => []
  );

export const navBarTreeToBreadcrumbs = ({ navBarTree, site, filename }) =>
  pipe(
    filename,
    tap(() => {
      assert(navBarTree);
      assert(site);
      assert(site.rootDir);
      assert(filename);
    }),
    filenameToHref(site),
    (hrefToMatch) => pipe(navBarTree, findBreadcrumbs({ hrefToMatch }))
  );
