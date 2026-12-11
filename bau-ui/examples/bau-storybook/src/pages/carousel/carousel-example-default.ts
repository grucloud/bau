import carousel from "@grucloud/bau-ui/carousel";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

const slides: any[] = [
  { src: "https://picsum.photos/seed/bau1/200/200" },
  { src: "https://picsum.photos/seed/bau2/200/200" },
  { src: "https://picsum.photos/seed/bau3/200/200" },
];

export default (context: Context) => {
  const { bau, css } = context;
  const { section, img } = bau.tags;

  const { Button } = button(context, {
    class: css`
      &.button {
        opacity: 0.4;
        &:hover {
          opacity: 1;
        }
      }
    `,
  });

  const Slide = ({ src }: any) => img({ src });

  const { Carousel } = carousel(context, {
    class: css`
      width: 200px;
      height: 200px;
      & img {
        width: 200px;
        height: 200px;
      }
    `,
  });

  const Previous = () => Button("\u25C0");
  const Next = () => Button("\u25B6");

  const Example = () => {
    return section(
      //
      Carousel({ slides, Slide, Previous, Next })
    );
  };

  return { Example };
};
