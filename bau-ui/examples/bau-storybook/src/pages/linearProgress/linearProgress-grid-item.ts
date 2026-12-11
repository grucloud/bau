import linearProgress from "@grucloud/bau-ui/linearProgress";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { LinearProgress } = linearProgress(context, options);

  const GridItem = (props: any) =>
    LinearProgress({
      ...props,
      "aria-label": "linear-progress",
      running: true,
    });

  return { GridItem };
};
