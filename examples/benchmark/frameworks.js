// The implementations of the benchmark, one folder each in frameworks/.
// The reference is the one the others are compared to in the report. The
// color: of its logo, for the report. The package: its version is shown
// in the report.
export const frameworks = [
  {
    name: "vanillajs",
    title: "Vanilla JS",
    color: "#f7df1e",
    keyed: true,
  },
  {
    name: "bau",
    package: "@grucloud/bau",
    title: "Bau.js",
    color: "#c4b5fd",
    keyed: true,
    reference: true,
  },
  {
    name: "react",
    package: "react",
    title: "React",
    color: "#61dafb",
    keyed: true,
  },
  {
    name: "angular",
    package: "@angular/core",
    title: "Angular",
    color: "#dd0031",
    keyed: true,
  },
  {
    name: "solid",
    package: "solid-js",
    title: "SolidJS",
    color: "#4f88c6",
    keyed: true,
  },
  {
    name: "svelte",
    package: "svelte",
    title: "Svelte",
    color: "#ff3e00",
    keyed: true,
  },
  {
    name: "vue",
    package: "vue",
    title: "Vue",
    color: "#42b883",
    keyed: true,
  },
];
