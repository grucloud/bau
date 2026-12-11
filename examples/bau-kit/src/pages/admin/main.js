export const Main = (context) => {
  const { tr, bau, router } = context;
  const { main, h1, button } = bau.tags;
  const Main = () =>
    main(
      h1(tr("Admin Area")),
      button(
        {
          onclick: () => router.navigate("/login"),
        },
        tr("Login")
      )
    );

  return { Main };
};
