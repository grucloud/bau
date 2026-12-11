import { type Layout } from "@grucloud/bau-router";
import { type Context } from "@grucloud/bau-ui/context";
import restCountries from "./restCountries";
import country from "./country";
import CountryStore from "./countryStore";

export const createRoutes = ({
  context,
  LayoutDefault,
}: {
  context: Context;
  LayoutDefault: Layout;
}) => {
  const store = CountryStore(context);

  const { Country } = country(context, { store });
  const { RestCountries } = restCountries(context, { store });

  return [
    {
      // The pages in the layout, with the header
      path: "",
      layout: LayoutDefault,
      children: [
        {
          path: "",
          action: (routerContext: any) => {
            if (store.getAll.data.val.length == 0) {
              store.getAll.run().catch(() => {}); // The error is displayed from the query's error state
            }
            return {
              routerContext,
              title: () => "Countries - Rest Countries",
              component: () => RestCountries(),
            };
          },
        },
        {
          path: "(?<country>.[^/]+)",
          action: ({ match: { groups } }: any) => {
            store.getByName.reset();
            store.findBorder.reset();

            // "United%20States%20of%20America" in the url
            const name = decodeURIComponent(groups.country);
            store.getByName.run({ name }).catch(() => {}); // The error is displayed from the query's error state
            return {
              title: () => `${name} - Rest Countries`,
              component: () => Country(groups),
            };
          },
        },
      ],
    },
  ];
};
