import assert from "node:assert";
import { fromHtml } from "hast-util-from-html";
import { toHast } from "mdast-util-to-hast";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { get, pipe, prepend, tap, when } from "riocuru";
import { unified } from "unified";

import remarkHeading from "./remarkHeading.js";
import { highlighter } from "./highlighter.js";

const handlers = {
  html: (...[, node]) => fromHtml(node.value, { fragment: true }),
};

const pluginInspec = () => (root) =>
  toHast(root, { handlers, allowDangerousHTML: true });

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkHeading)
  .use(pluginInspec)
  .use(rehypeStringify, { allowDangerousHTML: true })
  .freeze();

const processMarkdown = (content) => processor.process(content);

export const md2Html =
  ({ dom }) =>
  ({ contentMd = "", frontmatter }) =>
    pipe(
      contentMd,
      tap(() => {
        assert(frontmatter);
      }),
      when(() => frontmatter.title, prepend(`# ${frontmatter.title}\n`)),
      processMarkdown,
      get("value"),
      highlighter({ dom })
    );
