export default function (context) {
  const { bau, css } = context;
  const { main } = bau.tags;

  const className = css`
    grid-area: main;
  `;

  return function Home() {
    return main({ class: className }, "Home");
  };
}
