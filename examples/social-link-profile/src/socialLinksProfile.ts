import { type Context } from "@grucloud/bau-ui/context";

export default function (context: Context) {
  const { bau, css } = context;
  const { h1, a, p, article, img, figure, figcaption, ul, li } = bau.tags;

  const LINKS = [
    { name: "GitHub", href: "https://github.com" },
    { name: "Frontend Mentor", href: "https://www.frontendmentor.io" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Twitter", href: "https://twitter.com" },
    { name: "Instagram", href: "https://instagram.com" },
  ];

  const className = css`
    margin: auto;
    width: 100%;
    max-width: 384px;
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    background-color: var(--grey-800);
    border-radius: 1rem;
    & figure {
      display: flex;
      flex-direction: column;
      .profile-picture {
        width: 96px;
        border-radius: 50%;
        margin: auto;
      }
      & figcaption {
        text-align: center;
        .location {
          color: var(--green);
        }
      }
    }
    & p {
      text-align: center;
    }
    & ul {
      align-self: stretch;
      padding: 0;
      > li {
        list-style: none;
        background-color: var(--grey-700);
        border-radius: 0.5rem;
        margin: 1rem 0;
        display: flex;
        & a {
          padding: 0.8rem 0;
          width: 100%;
          border-radius: 0.5rem;
          color: var(--white);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.875rem;
          text-align: center;
          transition: background-color 0.2s, color 0.2s;
          &:hover,
          &:focus-visible {
            background-color: var(--green);
            color: var(--grey-900);
            outline: none;
          }
        }
      }
    }
  `;

  function SocialLinksProfile() {
    return article(
      { class: className },
      figure(
        img({
          class: "profile-picture",
          src: "./assets/images/avatar-jessica.jpeg",
          alt: "Jessica Randall",
        }),
        figcaption(
          h1("Jessica Randall"),
          p({ class: "location" }, "London, United Kingdom")
        )
      ),
      p("\"Front-end developer and avid reader.\""),
      ul(LINKS.map(({ name, href }) => li(a({ href }, name))))
    );
  }

  return { SocialLinksProfile };
}
