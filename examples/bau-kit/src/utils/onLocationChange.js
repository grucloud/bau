export const onLocationChange =
  ({ LayoutDefault, config: { base = "" } }) =>
  ({ router }) => {
    const {
      title,
      component,
      Layout = LayoutDefault,
    } = router.resolve({
      // "/admin" and "/admin/" both resolve to the root route "/"
      pathname: location.pathname.replace(base, "") || "/",
    });
    const app = document.getElementById("app");
    app.replaceChildren(Layout({ component }));
    document.title = `${title}`;
  };
