import spinner from "@grucloud/bau-ui/spinner";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { Spinner } = spinner(context, options);

  const GridItem = (props: any) => Spinner({ ...props });

  return { GridItem };
};
