export default function (context) {
  const { bau, css } = context;
  const { h1, h2, p, article } = bau.tags;

  const className = css`
    margin: 1rem;
    border: 2px dotted grey;
  `;

  function MyComponent() {
    return article(
      { class: className },
      h1("My Title"),
      h2("My Subtitle"),
      p("My paragraph")
    );
  }

  return { MyComponent };
}
