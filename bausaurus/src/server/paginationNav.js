import assert from "node:assert";
import { eq, get, pipe, reduce, switchCase, tap } from "riocuru";

import { filenameToHref } from "./utils.js";

const findInChild = ({ child, index, children, hrefToMatch }) =>
  pipe(
    child,
    switchCase(
      eq(get("data.href"), hrefToMatch),
      () => ({
        previous: children[index - 1]?.data,
        next: children[index + 1]?.data,
      }),
      findPagination(hrefToMatch)
    )
  );

// The pages before and after the page, null when it is not in the tree
const findPagination = (hrefToMatch) =>
  pipe(
    get("children", []),
    reduce(
      (found, child, index, children) =>
        found ?? findInChild({ child, index, children, hrefToMatch }),
      null
    )
  );

export const navBarTreeToPaginationNav = ({ navBarTree, site, filename }) =>
  pipe(
    filename,
    tap(() => {
      assert(navBarTree);
      assert(site);
      assert(filename);
    }),
    filenameToHref(site),
    (hrefToMatch) => pipe(navBarTree, findPagination(hrefToMatch)),
    (pagination) => pagination ?? undefined
  );
