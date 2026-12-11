import Bau from "@grucloud/bau";
import BauRouter from "./bau-router";

// The context is passed around your components through the dependency injection pattern
const context = {
  bau: Bau({}),
  window,
  // t for translate
  t: (str) => str,
};

// Simple example with a default page and a secondary page:
const MyDefaultPage = ({ bau }) => {
  const { h1, div } = bau.tags;
  const MyDefaultPage = () => div(h1("My Default Page"));

  return { MyDefaultPage };
};

const MyPage2 = ({ bau }) => {
  const { h1, div } = bau.tags;
  const MyPage2 = () => div(h1("MyPage2"));

  return { MyPage2 };
};

// Your pages reside in a layout: the page in its outlet
const layoutDefault = (context) => {
  const { bau } = context;
  const { main, h1, header, footer, a, ul, li } = bau.tags;

  const Header = () =>
    header(
      h1("My Header"),
      ul(
        li(a({ href: "/" }, "Landing")),
        li(a({ href: "/page2" }, "Page 2")),
        li(a({ href: "https://github.com/grucloud/bau" }, "Bau GitHub"))
      )
    );
  const Footer = () => footer(h1("My Footer"));

  function LayoutDefault({ outlet }) {
    return main(Header(), () => outlet.val, Footer());
  }

  return { LayoutDefault };
};

// The routes, in the layout: a route without action holds layouts only.
// Created once the router is in the context: context.router
const createRoutes = (context) => [
  {
    path: "",
    layout: layoutDefault(context).LayoutDefault,
    children: [
      {
        path: "",
        action: () => ({ title: () => "MyDefaultPage", component: MyDefaultPage(context).MyDefaultPage }),
      },
      {
        path: "page2",
        action: () => ({ title: () => "MyPage2", component: MyPage2(context).MyPage2 }),
      },
      // The page when no route is found: any other path
      { path: ".*", action: () => pageNotFound(context) },
    ],
  },
];

const pageNotFound = ({ bau, t }) => {
  const { h1, div } = bau.tags;
  return {
    title: () => t("Page Not Found"),
    component: () => div(h1(t("Page Not Found"))),
  };
};

BauRouter({
  context,
  container: document.getElementById("app"),
  routes: () => createRoutes(context),
});
