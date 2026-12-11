import carousel, { type Slide } from "@grucloud/bau-ui/carousel";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div } = bau.tags;
  const { Carousel } = carousel(context);

  const slides: Slide[] = [{ src: "https://picsum.photos/seed/bau/200/200" }];

  const Previous = () => div("Previous");
  const Next = () => div("Next");

  const CarouselGridItem = (props: any) =>
    Carousel({ ...props, slides, Next, Previous });

  return { CarouselGridItem };
};
