import slugify from "@sindresorhus/slugify";
import { toString } from "mdast-util-to-string";
import { filterOut, get, isEmpty, isIn, pipe, when } from "riocuru";
import { visit } from "unist-util-visit";

const getTextNodes = pipe(
  get("children"),
  filterOut(pipe(get("type"), isIn(["html", "jsx"])))
);

// toString has a second argument, the options
const nodesToString = (...[nodes]) => toString(nodes);

const headingToId = (heading) =>
  pipe(
    heading,
    getTextNodes,
    when(isEmpty, () => heading),
    nodesToString,
    slugify
  );

const setId = ({ data, id }) => ({
  ...data,
  hProperties: { ...data?.hProperties, id },
  id,
});

const plugin = () => (root) => {
  visit(root, "heading", (heading) => {
    heading.data = setId({ data: heading.data, id: headingToId(heading) });
  });
};

export default plugin;
