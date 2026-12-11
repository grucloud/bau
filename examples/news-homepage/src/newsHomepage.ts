import { type Context } from "@grucloud/bau-ui/context";

const HEADERS = ["Home", "New", "Popular", "Trending", "Categories"];

const NEWS = [
  {
    title: "Hydrogen VS Electric Cars",
    description: "Will hydrogen-fueled cars ever catch up to EVs?",
  },
  {
    title: "The Downsides of AI Artistry",
    description:
      "What are the possible adverse effects of on-demand AI image generation?",
  },
  {
    title: "Is VC Funding Drying Up?",
    description:
      "Private funding by VC firms is down 50% YOY. We take a look at what that means.",
  },
];

const TOP_ARTICLES = [
  {
    image: "./assets/images/image-retro-pcs.jpg",
    title: "Reviving Retro PCs",
    description: "What happens when old PCs are given modern upgrades?",
  },
  {
    image: "./assets/images/image-top-laptops.jpg",
    title: "Top 10 Laptops of 2022",
    description: "Our best picks for various needs and budgets.",
  },
  {
    image: "./assets/images/image-gaming-growth.jpg",
    title: "The Growth of Gaming",
    description: "How the pandemic has sparked fresh opportunities.",
  },
];

const MOBILE = "(max-width: 767px)";

export default function (context: Context) {
  const { bau, css, window } = context;
  const {
    article,
    nav,
    ul,
    ol,
    li,
    header,
    section,
    aside,
    div,
    h1,
    h2,
    h3,
    p,
    a,
    img,
    picture,
    source,
    button,
    span,
  } = bau.tags;

  const menuOpen = bau.state(false);
  // Statement bodies: bau sets onclick as a DOM property, and a handler
  // returning false would cancel the click (the menu links would not navigate)
  const openMenu = () => {
    menuOpen.val = true;
  };
  const closeMenu = () => {
    menuOpen.val = false;
  };
  const onkeydown = (event: KeyboardEvent) =>
    event.key == "Escape" && closeMenu();

  const className = css`
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "header header"
      "hero new"
      "articles articles";
    gap: 2rem;
    max-width: 1110px;
    margin-inline: auto;
    padding: 4rem 1rem;
    color: var(--dark-grayish-blue);

    a {
      text-decoration: none;
      transition: color 0.2s;
    }

    > header {
      grid-area: header;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
      .menu-open,
      .menu-close,
      .overlay {
        display: none;
      }
      .menu-open,
      .menu-close {
        background: none;
        border: none;
        cursor: pointer;
      }
      .main-nav ul {
        list-style: none;
        display: flex;
        gap: 2.5rem;
        a {
          color: var(--dark-grayish-blue);
          &:hover,
          &:focus-visible {
            color: var(--soft-orange);
          }
        }
      }
    }

    .hero {
      grid-area: hero;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      picture {
        grid-column: 1 / -1;
      }
      img {
        display: block;
        width: 100%;
        height: auto;
      }
      h1 {
        color: var(--very-dark-blue);
        font-size: 3.5rem;
        font-weight: 800;
        line-height: 1;
      }
      .hero-text {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.5rem;
        line-height: 1.6;
      }
      .read-more {
        align-self: flex-start;
        padding: 0.9rem 2.2rem;
        background-color: var(--soft-red);
        color: var(--very-dark-blue);
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.25rem;
        text-transform: uppercase;
        transition: background-color 0.2s, color 0.2s;
        &:hover,
        &:focus-visible {
          background-color: var(--very-dark-blue);
          color: var(--off-white);
        }
      }
    }

    .new {
      grid-area: new;
      padding: 1.5rem;
      background-color: var(--very-dark-blue);
      h2 {
        color: var(--soft-orange);
        font-size: 2.5rem;
        font-weight: 700;
      }
      ul {
        list-style: none;
      }
      li {
        padding-block: 1.8rem;
        border-bottom: 1px solid var(--dark-grayish-blue);
        &:last-child {
          border-bottom: none;
          padding-bottom: 0.5rem;
        }
      }
      h3 {
        margin-bottom: 0.5rem;
        font-size: 1.25rem;
        font-weight: 800;
        a {
          color: var(--off-white);
          &:hover,
          &:focus-visible {
            color: var(--soft-orange);
          }
        }
      }
      p {
        color: var(--grayish-blue);
        line-height: 1.6;
      }
    }

    .top-articles {
      grid-area: articles;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-top: 2rem;
      > li {
        display: grid;
        grid-template-columns: 100px 1fr;
        gap: 1.5rem;
      }
      img {
        display: block;
        width: 100px;
        height: 127px;
        object-fit: cover;
      }
      .number {
        display: block;
        color: var(--soft-red);
        font-size: 2rem;
        font-weight: 700;
      }
      h3 {
        margin-block: 0.5rem;
        font-size: 1.1rem;
        font-weight: 800;
        a {
          color: var(--very-dark-blue);
          &:hover,
          &:focus-visible {
            color: var(--soft-red);
          }
        }
      }
      p {
        line-height: 1.6;
      }
    }

    @media ${MOBILE} {
      grid-template-columns: 1fr;
      grid-template-areas:
        "header"
        "hero"
        "new"
        "articles";
      padding: 1.5rem 1rem 4rem;

      > header {
        margin-bottom: 0;
        .menu-open,
        .menu-close {
          display: block;
        }
        .overlay {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 10;
          background-color: hsl(240 100% 5% / 0.5);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s;
          &.open {
            opacity: 1;
            pointer-events: auto;
          }
        }
        .main-nav {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 20;
          display: flex;
          flex-direction: column;
          width: 68%;
          height: 100vh;
          padding: 1.75rem 1.5rem;
          background-color: var(--off-white);
          /* Hidden off-screen, and out of the tab order, when closed */
          transform: translateX(100%);
          visibility: hidden;
          transition: transform 0.3s, visibility 0.3s;
          &.open {
            transform: none;
            visibility: visible;
          }
          .menu-close {
            align-self: flex-end;
          }
          ul {
            flex-direction: column;
            gap: 1.5rem;
            margin-top: 5.5rem;
            a {
              color: var(--very-dark-blue);
              font-size: 1.1rem;
            }
          }
        }
      }

      .hero {
        grid-template-columns: 1fr;
        gap: 1.25rem;
        h1 {
          font-size: 2.5rem;
        }
      }

      .new h2 {
        font-size: 2rem;
      }

      .top-articles {
        grid-template-columns: 1fr;
        margin-top: 1.5rem;
      }
    }
  `;

  const Header = () =>
    header(
      a(
        { href: "#", class: "logo" },
        img({
          src: "./assets/images/logo.svg",
          alt: "W. home",
          width: 65,
          height: 40,
        })
      ),
      button(
        {
          type: "button",
          class: "menu-open",
          "aria-label": "Open menu",
          "aria-controls": "main-nav",
          "aria-expanded": () => String(menuOpen.val),
          onclick: openMenu,
        },
        img({ src: "./assets/images/icon-menu.svg", alt: "" })
      ),
      div({
        class: () => ["overlay", menuOpen.val && "open"],
        onclick: closeMenu,
      }),
      nav(
        {
          id: "main-nav",
          "aria-label": "Main",
          class: () => ["main-nav", menuOpen.val && "open"],
        },
        button(
          {
            type: "button",
            class: "menu-close",
            "aria-label": "Close menu",
            onclick: closeMenu,
          },
          img({ src: "./assets/images/icon-menu-close.svg", alt: "" })
        ),
        ul(
          HEADERS.map((name) =>
            li(a({ href: `#${name.toLowerCase()}`, onclick: closeMenu }, name))
          )
        )
      )
    );

  const Hero = () =>
    section(
      { class: "hero" },
      picture(
        source({
          media: MOBILE,
          srcset: "./assets/images/image-web-3-mobile.jpg",
        }),
        img({
          src: "./assets/images/image-web-3-desktop.jpg",
          alt: "",
          width: 1460,
          height: 600,
        })
      ),
      h1("The Bright Future of Web 3.0?"),
      div(
        { class: "hero-text" },
        p(
          "We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?"
        ),
        a({ href: "#", class: "read-more" }, "Read more")
      )
    );

  const New = () =>
    aside(
      { class: "new", "aria-labelledby": "new-title" },
      h2({ id: "new-title" }, "New"),
      ul(
        NEWS.map(({ title, description }) =>
          li(h3(a({ href: "#" }, title)), p(description))
        )
      )
    );

  const TopArticles = () =>
    ol(
      { class: "top-articles", "aria-label": "Top articles" },
      TOP_ARTICLES.map(({ image, title, description }, index) =>
        li(
          img({ src: image, alt: "", width: 100, height: 127 }),
          div(
            span(
              { class: "number" },
              String(index + 1).padStart(2, "0")
            ),
            h3(a({ href: "#" }, title)),
            p(description)
          )
        )
      )
    );

  const NewsHomepage = () =>
    article(
      {
        class: className,
        bauMounted: () => window.addEventListener("keydown", onkeydown),
        bauUnmounted: () => window.removeEventListener("keydown", onkeydown),
      },
      Header(),
      Hero(),
      New(),
      TopArticles()
    );

  return { NewsHomepage };
}
