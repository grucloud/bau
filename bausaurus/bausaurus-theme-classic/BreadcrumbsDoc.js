import breadcrumbs from "@grucloud/bau-ui/breadcrumbs/breadcrumbs.js";
import { assign, get, pipe } from "riocuru";

const toBreadcrumbsProps =
  ({ css }) =>
  ({ breadcrumbs }) => ({
    "data-breadcrumbs": JSON.stringify(breadcrumbs),
    class: css`
      grid-area: breadcrumbs;
    `,
    items: [{ href: "", name: "\u2302" }, ...breadcrumbs],
  });

export default pipe(
  assign({ Breadcrumbs: pipe(breadcrumbs, get("Breadcrumbs")) }),
  ({ css, Breadcrumbs }) => ({
    BreadcrumbsDoc: pipe(toBreadcrumbsProps({ css }), Breadcrumbs),
  })
);
