import avatar from "@grucloud/bau-ui/avatar";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section } = bau.tags;

  const { Avatar } = avatar(context, {
    class: css`
      > img {
        background: var(--color-gray-100);
        border-radius: 50%;
      }
    `,
  });

  const Example = () => {
    return section(
      Avatar({
        src: "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=robohash&f=y",
        alt: "my avatar",
      })
    );
  };

  return { Example };
};
