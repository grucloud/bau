import { main } from "./main";
import { notFoundRoute } from "../../utils/notFoundRoute";
//import { asyncView } from "../asyncView";

export const createRoutes = ({ context, LayoutDefault }) => [
  {
    // The pages in the layout, with the header and the footer
    path: "",
    layout: LayoutDefault,
    children: [
      {
        path: "",
        action: () => ({
          title: () => "Home",
          component: main(context).Main,
        }),
      },
      // {
      //   path: "login",
      //   action: () => ({
      //     title: "Login",
      //     component: asyncView({
      //       context,
      //       getModule: () => import("../formLogin"),
      //       Loader: () => "Loading",
      //     }),
      //   }),
      // },
      notFoundRoute(context),
    ],
  },
];
