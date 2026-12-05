import { type RouteResult } from "@grucloud/bau-router";

// Listens to each page shown: the title and the description
export const onShow = ({
  route,
}: {
  route: RouteResult & { description?: string };
}) => {
  document.title = `${route.title} - GruCloud`;
  // @ts-ignore
  document.getElementsByTagName("meta")["description"].content =
    route.description;
};
