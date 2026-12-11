import loadingButton from "@grucloud/bau-ui/loadingButton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { LoadingButton } = loadingButton(context, options);

  const GridItem = (props: any) =>
    LoadingButton({ ...props, loading: true }, "Save");

  return { GridItem };
};
