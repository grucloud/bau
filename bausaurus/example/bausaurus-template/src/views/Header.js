import { assign, get, pipe } from "riocuru";

const navBarLeft = ({
  bau: {
    tags: { div, a, img },
  },
  css,
  tr,
}) => ({
  NavBarLeft: () =>
    div(
      {
        class: css`
          grid-area: header;
          display: flex;
          align-items: center;
          & .title {
            font-weight: var(--font-weight-bold);
          }
          & a {
            color: var(--font-color);
            text-decoration: none;
            padding: 1rem 0.5rem;
          }
          > img {
            padding: 0.5rem;
          }
        `,
      },
      img({
        alt: "GruCloud",
        src: "/grucloud.svg",
        width: 30,
        height: 30,
      }),
      a({ class: "title", href: "/" }, tr("Your Project")),
      a({ href: "/docs/" }, tr("Docs"))
    ),
});

const navBarRight = ({
  bau: {
    tags: { a, img },
  },
  css,
}) => ({
  NavBarRight: () =>
    a(
      {
        target: "_blank",
        href: "https://github.com/grucloud/bau",
        title: "GitHub",
      },
      img({
        class: css`
          vertical-align: middle;
          padding-right: 1rem;
        `,
        alt: "GitHub",
        src: "/github.svg",
        width: 30,
        height: 30,
      })
    ),
});

export default pipe(
  assign({
    NavBarLeft: pipe(navBarLeft, get("NavBarLeft")),
    NavBarRight: pipe(navBarRight, get("NavBarRight")),
  }),
  ({
    bau: {
      tags: { header },
    },
    css,
    NavBarLeft,
    NavBarRight,
  }) => ({
    Header: () =>
      header(
        {
          class: css`
            z-index: 2;
            position: sticky;
            top: 0;
            grid-area: header;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: var(--shadow-s);
            background-color: var(--background-color);
          `,
        },
        NavBarLeft(),
        NavBarRight()
      ),
  })
);
