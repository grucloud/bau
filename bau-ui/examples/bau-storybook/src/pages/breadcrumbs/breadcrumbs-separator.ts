import { Context } from "@grucloud/bau-ui/context";
import breadcrumbs, {
  type BreadcrumbsProps,
} from "@grucloud/bau-ui/breadcrumbs";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const breadcrumbsProps: BreadcrumbsProps = {
    items: [
      {
        href: "/",
        name: "\u2302",
      },
      { name: "Dir", href: "/dir" },
      { href: "/dir/subdir", name: "SubDir" },
    ],
  };

  const { Breadcrumbs } = breadcrumbs(context, {
    variant: "plain",
    color: "neutral",
    separator: "/",
  });

  const Example = () => {
    return section(
      //
      Breadcrumbs(breadcrumbsProps)
    );
  };

  return { Example };
};
