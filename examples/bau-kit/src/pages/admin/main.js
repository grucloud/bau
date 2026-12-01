export const Main = (context) => {
  const { tr, bau, config } = context;
  const { main, h1, button } = bau.tags;
  return () =>
    main(
      h1(tr("Admin Area")),
      button(
        {
          onclick: () => {
            history.pushState({}, null, `${config.base}/login`);
          },
        },
        tr("Login")
      )
    );
};
