export const Main = (context) => {
  const { tr, bau, router } = context;
  const { main, h1, button } = bau.tags;
  return () =>
    main(
      h1(tr("Admin Area")),
      button(
        {
          onclick: () => router.navigate("/login"),
        },
        tr("Login")
      )
    );
};
