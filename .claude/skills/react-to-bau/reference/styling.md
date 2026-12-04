# Styling

CSS-in-JS, CSS modules, style objects, Tailwind. Part of the [React to Bau.js skill](../SKILL.md).

- CSS modules, styled-components, Emotion: `css` from `@grucloud/bau-css` returns a class name;
  nesting with `&`. `keyframes` and `createGlobalStyles` too.
- `style={{ color: "red" }}`: **a style object is ignored**; give a string, `style: "color: red"`,
  or a function for a reactive one, `style: () => \`width: ${width.val}px\``.
- Tailwind and plain CSS: the class names work as they are.

The details, with examples, are in the
[styling file of the bau skill](../../bau/reference/styling.md).
