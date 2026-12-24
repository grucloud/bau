import { callProp, eq, flatMap, get, map, pipe } from "riocuru";

// The nodes of a Markdown tree: { type, children, … }

// The text of the nodes, without their markup
export const toText = pipe(
  map(({ value, alt, children = [] }) => value ?? alt ?? toText(children)),
  callProp("join", "")
);

// All the nodes of a type, such as the headings
export const findNodes = (type) =>
  pipe(
    get("children", []),
    flatMap((node) => [
      ...[node].filter(eq(get("type"), type)),
      ...findNodes(type)(node),
    ])
  );
