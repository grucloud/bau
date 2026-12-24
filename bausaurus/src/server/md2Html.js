import assert from "node:assert";
import { forEach, get, pipe, prepend, tap, when } from "riocuru";

import { findNodes, parseMarkdown, toHtml } from "../libs/markdown/markdown.js";
import { headingToId } from "./headingId.js";
import { highlighter } from "./highlighter.js";

const setHeadingIds = pipe(
  findNodes("heading"),
  forEach((heading) => {
    heading.id = headingToId(heading);
  })
);

// Closes the tags left open, like a browser
const normalizeHtml =
  ({ dom }) =>
  (html) =>
    pipe(
      "template",
      (name) => dom.window.document.createElement(name),
      tap((template) => {
        template.innerHTML = html;
      }),
      get("innerHTML")
    );

export const md2Html =
  ({ dom }) =>
  ({ contentMd = "", frontmatter }) =>
    pipe(
      contentMd,
      tap(() => {
        assert(frontmatter);
      }),
      when(() => frontmatter.title, prepend(`# ${frontmatter.title}\n`)),
      parseMarkdown(),
      tap(setHeadingIds),
      toHtml({ writeHtml: normalizeHtml({ dom }) }),
      highlighter({ dom })
    );
