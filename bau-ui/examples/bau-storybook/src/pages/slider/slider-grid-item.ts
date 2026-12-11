import slider from "@grucloud/bau-ui/slider";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const sliderState = bau.state(0);

  const oninput = (event: any) => {
    sliderState.val = event?.target.value;
  };

  const { Slider } = slider(context);

  const GridItem = (props: any) =>
    Slider({ "aria-label": "slider", ...props, oninput });

  return { GridItem };
};
