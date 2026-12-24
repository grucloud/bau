import riocuru from "eslint-plugin-riocuru";

export default [
  { ignores: ["**/dist/", "**/test-results/", "**/playwright-report/"] },
  ...riocuru.configs.recommended,
  {
    // The code that runs in the browser
    files: ["bausaurus-core/**", "bausaurus-theme-classic/**", "example/**"],
    languageOptions: {
      globals: {
        document: "readonly",
        location: "readonly",
        window: "readonly",
        // Written in the pages by the server
        __BAUSAURUS_SITE_DATA__: "readonly",
      },
    },
  },
];
