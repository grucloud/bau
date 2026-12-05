export const Colors = [
  "neutral",
  "primary",
  "success",
  "danger",
  "warning",
  //"none",
];
export const Variants = ["plain", "outline", "solid"];
export const Sizes = ["sm", "md", "lg"];

// The elements of a color: their rules use its shades, --accent and the
// others, set by the global style
export const ofColor = `:is(${Colors.map((color) => `.${color}`).join(", ")})`;
