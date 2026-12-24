import { assign, get, pipe } from "riocuru";

import hero from "./Hero";
import features from "./Features";

const featuresContent = [
  {
    title: "ABC",
    Content: () => "Awesome Project",
  },
  {
    title: "DEF",
    Content: () => "BlAzInG FaSt",
  },
];

export default pipe(
  assign({
    Hero: pipe(hero, get("Hero")),
    Features: pipe(features, get("Features")),
    className: ({ css }) => css`
      grid-area: main;
    `,
  }),
  ({
    bau: {
      tags: { div },
    },
    className,
    Hero,
    Features,
  }) => ({
    Main: () =>
      div(
        {
          class: className,
        },
        Hero({
          name: "Super Duper Project",
          text: "Bla Bla Bla",
          tagLine: "The sharpest knife in the drawer",
        }),
        Features({ featuresContent })
      ),
  })
);
