import { Main } from "./main";
import FormLogin from "../formLogin";
import { notFoundRoute } from "../../utils/notFoundRoute";

export const createRoutes = ({ context, LayoutDefault }) => [
  {
    // The pages in the layout, with the header and the footer
    path: "",
    layout: LayoutDefault,
    children: [
      {
        path: "",
        action: () => ({
          title: () => "Admin",
          component: Main(context).Main,
        }),
      },
      {
        path: "login",
        action: () => ({
          title: () => "Admin Login",
          component: FormLogin(context).FormLogin,
        }),
      },
      notFoundRoute(context),
    ],
  },
];
