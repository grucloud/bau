import avatar from "@grucloud/bau-ui/avatar";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options?: any) => {
  const { css } = context;

  const { Avatar } = avatar(context, {
    ...options,
    class: css`
      > img {
        border-radius: 50%;
      }
    `,
  });
  const GridItem = (props: any) =>
    Avatar({
      ...props,
      src: "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=robohash&f=y",
      alt: "my avatar",
    });

  return { GridItem };
};
