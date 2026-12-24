import { eq, filterOut, get, isEmpty, pipe, when } from "riocuru";

import { toText } from "../libs/markdown/markdown.js";
import { slugify } from "../libs/slugify/slugify.js";

const isHtml = eq(get("type"), "html");

// The id of a heading, from its text without html
export const headingToId = ({ children }) =>
  pipe(
    children,
    filterOut(isHtml),
    when(isEmpty, () => children),
    toText,
    slugify
  );
