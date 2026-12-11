import { type Context } from "@grucloud/bau-ui/context";
import breadcrumbs from "@grucloud/bau-ui/breadcrumbs";
export default function (context: Context) {
  const { bau, router } = context;
  const { Breadcrumbs } = breadcrumbs(context, {
    size: "sm",
    variant: "plain",
    color: "neutral",
    separator: "/",
  });

  const breadcrumbsState = bau.derive(() => {
    const { pathname } = router.location.val;
    const splitted = pathname
      .split("/")
      .reduce(
        (acc: any, value: any, index: number) => [
          ...acc,
          {
            name: index ? value : "\u2302",
            href: index
              ? pathname
                  .split("/")
                  .slice(0, index + 1)
                  .join("/")
              : "/",
          },
        ],
        []
      )
      .filter(({ name }: any) => name);
    return splitted;
  });

  function BreadcrumbsNav() {
    return () =>
      Breadcrumbs({
        items: breadcrumbsState.val,
      });
  }

  return { BreadcrumbsNav };
}
