import assert from "node:assert";
import { all, assign, get, pipe, tap } from "riocuru";

import { frontMatter } from "../libs/front-matter/frontMatter.js";
import { md2Toc } from "./md2Toc.js";
import { md2Html } from "./md2Html.js";

export const processMarkdownContent =
  ({ dom, context }) =>
  ({ filename, code }) =>
    pipe(
      code,
      tap(() => {
        assert(dom);
        assert(context);
        assert(code);
        assert(filename);
      }),
      frontMatter,
      all({
        filename: () => filename,
        contentMd: get("content"),
        frontmatter: get("data"),
      }),
      assign({
        contentHtml: md2Html({ dom, context }),
        toc: md2Toc,
      })
    );
