// Zinc grays, a near-black ink, calm colors deep enough for a white text
const ColorPaletteDefault = [
  ["neutral", { h: "240", s: "6%", l: "10%" }],
  ["primary", { h: "221", s: "83%", l: "53%" }],
  ["secondary", { h: "262", s: "83%", l: "58%" }],
  ["success", { h: "142", s: "72%", l: "29%" }],
  ["info", { h: "201", s: "96%", l: "32%" }],
  ["warning", { h: "26", s: "90%", l: "37%" }],
  ["danger", { h: "0", s: "72%", l: "51%" }],
];

const SHADES_LIGHT = [
  ["light", "1.15"],
  ["lighter", "1.3"],
  ["lightest", "1.7"],
];
const SHADES_DARK = [
  ["dark", "0.9"],
  ["darker", "0.7"],
  ["darkest", "0.5"],
];

const darkVar = (color) => `var(--color-${color})`;

const variantToCss = () =>
  ColorPaletteDefault.map(
    ([color]) =>
      `
.outline.${color} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
/* A tint of the color on the background, light whatever the color: its lightest
   shade, a multiple of its lightness, stays dark for a dark color such as neutral */
.soft.${color} {
  background-color: color-mix(in srgb, var(--color-${color}) 15%, var(--background-color));
}
.solid.${color} {
  background-color: ${darkVar(color)};
}
`
  ).join("\n");

// The color of an element, from its class: --accent and its shades
const accentToCss = (colorPalette) =>
  colorPalette
    .map(
      ([color]) =>
        `
.${color} {
  --accent: var(--color-${color});
  --accent-text: var(--color-${color}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${
    color == "neutral" ? "var(--color-border)" : `var(--color-${color}-text)`
  };
  --accent-light: var(--color-${color}-light);
  --accent-lightest: var(--color-${color}-lightest);
}
`
    )
    .join("\n");

const darkColors = () =>
  ColorPaletteDefault.flatMap(([color]) => [
    `--color-${color}-s: var(--color-${color}-dark-s);`,
    // Light enough to be read on the dark background
    `--color-${color}-text: hsl(var(--color-${color}-h), var(--color-${color}-s), 70%);`,
  ]).join("\n");

const indexToColor = (index) => {
  return 100 - index * 10;
};

const buildGrays = () =>
  new Array(10)
    .fill("")
    .map(
      (v, index) =>
        `--color-gray-${index * 100}: hsl(240, 5%, ${indexToColor(index)}%);`
    )
    .join("\n");

export const buildEmphasis = ({ dark }) =>
  new Array(10)
    .fill("")
    .map(
      (v, index) =>
        `--color-emphasis-${index * 100}: var(--color-gray-${
          dark ? 1000 - index * 100 : index * 100
        });`
    )
    .join("\n");

const buildColor = ([color, { h, s, l }]) =>
  [
    `--color-${color}-h: ${h};`,
    `--color-${color}-l: ${l};`,
    `--color-${color}-base-s: ${s};`,
    // A text of the color, on the background
    `--color-${color}-text: var(--color-${color});`,
    `--color-${color}-s: var(--color-${color}-base-s);`,
    `--color-${color}-dark-s: calc(${s} - 25%);`,
    `--color-${color}-hsl: var(--color-${color}-h), var(--color-${color}-s), var(--color-${color}-l);`,
    `--color-${color}: hsl(var(--color-${color}-hsl));`,
    ...SHADES_LIGHT.map(
      ([shade, value]) =>
        `--color-${color}-${shade}: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * ${value}));`
    ),
    ...SHADES_DARK.map(
      ([shade, value]) =>
        `--color-${color}-${shade}: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * ${value}));`
    ),
    `--color-${color}-contrast-background: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) / var(--contrast-background-value)));`,
    `--color-${color}-contrast-foreground: hsl(var(--color-${color}-h), var(--color-${color}-s), calc(var(--color-${color}-l) * var(--contrast-foreground-value)));`,
  ].join("\n");

export default function globalStyle(
  { createGlobalStyles },
  { colorPalette = ColorPaletteDefault } = {}
) {
  createGlobalStyles`
    * {
      margin: 0;
      padding: 0;
    }
   
    :root {
      --color-scheme: light;
      --contrast-background-value: 90%;
      --contrast-foreground-value: 70%;
      --contrast-background-dark-value: 70%;
      --contrast-foreground-dark-value: 90%;
      --color-white: #fff;
      --color-black: #000;
      ${colorPalette.map(([color, hsl]) => buildColor([color, hsl])).join("\n")}
      ${buildGrays()}
      ${buildEmphasis({})}
      ${variantToCss()}
      ${accentToCss(colorPalette)}
      --color-content: hsl(240, 10%, 4%);
      --color-content-inverse: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 4%, 46%);
      /* The edge of the fields, 3:1 at least on the background */
      --color-border: hsl(240, 5%, 58%);
      /* The edge of a card or a button, its text tells it */
      --color-border-subtle: hsl(240, 6%, 90%);
      --color-hover: hsl(240, 5%, 96%);
      --color-focus: var(--color-content);
      --background-color: var(--color-white);
      --global-border-width: 1px;
      --global-radius: 0.375rem;
      --font-color: var(--color-content);
      --font-color-base: var(--color-content);
      --font-color-disabled: var(--color-emphasis-600);
      --font-color-inverse: var(--color-content-inverse);
      --font-color-secondary: var(--color-content-secondary);
      --font-color-inverse-secondary: hsl(0, 0%, 85%);
      --font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
        "Helvetica Neue", Arial, sans-serif;
      --font-family-monospace: Consolas, monospace;
      --font-weight-light: 300;
      --font-weight-normal: 400;
      --font-weight-semibold: 500;
      --font-weight-bold: 700;
      --global-spacing: 1rem;
      --spacing-vertical: var(--global-spacing);
      --spacing-horizontal: var(--global-spacing);
      --transition-fast: 200ms;
      --transition-slow: 400ms;
      /* Barely there */
      --shadow-s: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-m: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -4px rgba(0, 0, 0, 0.1);
      --font-size-base: 100%;
      --line-height-base: 1.65;
      --link-color: var(--color-primary);
      --brightness-hover-always: 110%;
      --brightness-active-always: 120%;
      --brightness-hover: 95%;
      --brightness-hover-reverse: 140%;
      --brightness-active: 90%;
      .plain {
        background-color: var(--background-color);
      }
      .outline {
        background-color: var(--background-color);
      }
      .solid {
        color: var(--font-color-inverse);
      }
      .sm {
        font-size: 0.8rem;
      }
      .md {
        font-size: 1rem;
      }
      .lg {
        font-size: 1.2rem;
      }
    }
    :root {
      font-family: var(--font-family);
      color-scheme: var(--color-scheme);
      color: var(--color-content);
      font: var(--font-size-base) / var(--line-height-base) var(--font-family);
    }
    body {
      background-color: var(--background-color);
    }
    /* One focus ring for the keyboard, around the element */
    :focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    /* Text fields: the ring on their border, inside their box, so a
       parent with overflow and no padding does not clip it */
    input:not([type="checkbox"], [type="radio"], [type="range"]):focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline-offset: -1px;
    }
    html:has(dialog[open]) {
      overflow: hidden;
    }
    html[data-theme="dark"] {
      ${darkColors()}
      --color-scheme: dark;
      --background-color: hsl(240, 10%, 4%);
      --color-border: hsl(240, 5%, 42%);
      --color-border-subtle: hsl(240, 4%, 18%);
      --color-hover: hsl(240, 4%, 14%);
      /* A neutral fill seen on the dark background */
      --color-neutral-l: 26%;
      /* The primary color, light enough to be read on the dark background */
      --link-color: hsl(var(--color-primary-h), var(--color-primary-s), 70%);
      --hover-overlay: rgba(255, 255, 255, 0.05);
      --color-content: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 5%, 65%);
      --brightness-hover-always: 115%;
      --brightness-active-always: 120%;
      --brightness-active: 140%;
      --brightness-hover: 125%;
      --brightness-hover-reverse: 70% ${buildEmphasis({ dark: true })};
    }
  `;
}
