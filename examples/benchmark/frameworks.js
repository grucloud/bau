// The implementations of the benchmark, one folder each in frameworks/.
// The reference is the one the others are compared to in the report.
export const frameworks = [
  {
    name: "vanillajs",
    title: "Vanilla JS",
    keyed: true,
  },
  {
    name: "bau",
    title: "Bau.js",
    keyed: true,
    reference: true,
  },
  {
    name: "react",
    title: "React",
    keyed: true,
  },
  {
    name: "vue",
    title: "Vue",
    keyed: true,
  },
];
