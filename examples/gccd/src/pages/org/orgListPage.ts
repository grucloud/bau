import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";

import page from "../../components/page";
import orgList from "../../components/org/orgList";

export default function (context: Context) {
  const { bau, stores, config } = context;
  const { getAllQuery } = stores.org;
  const { h1, header } = bau.tags;
  const { Button: ButtonAdd } = button(context, { color: "primary", variant: "solid" });
  const { Page } = page(context);

  const { OrgList } = orgList(context);

  function OrgListPage({}) {
    getAllQuery.run();

    return Page(
      header(
        h1("Organisations"),
        ButtonAdd(
          {
            href: `${config.base}/org/create`,
          },
          "+ New Organisation"
        )
      ),
      OrgList(getAllQuery)
    );
  }

  return { OrgListPage };
}
