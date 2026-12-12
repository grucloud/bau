import carousel, { type Slide } from "@grucloud/bau-ui/carousel";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div, img } = bau.tags;
  const { Carousel } = carousel(context);

  const slides: Slide[] = [{ src: "https://picsum.photos/seed/bau/200/200" }];

  const Slide = ({ src }: Slide) => img({ src, alt: "A photo", width: 200 });
  const Previous = () => div("Previous");
  const Next = () => div("Next");

  const GridItem = (props: any) =>
    Carousel({ ...props, slides, Slide, Next, Previous });

  return { GridItem };
};
