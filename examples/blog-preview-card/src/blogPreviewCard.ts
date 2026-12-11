import { type Context } from "@grucloud/bau-ui/context";

export default function (context: Context) {
  const { bau, css } = context;
  const { h1, h3, div, p, a, article, img, figure, figcaption, span } =
    bau.tags;

  const className = css`
    border: 1px solid var(--Black);
    width: 100%;
    max-width: 384px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-radius: 1.25rem;
    background-color: var(--White);
    padding: 1.5rem;
    box-shadow: 8px 8px 0 var(--Black);
    transition: box-shadow 0.2s;
    &:hover,
    &:focus-within {
      box-shadow: 16px 16px 0 var(--Black);
    }
    & img {
      display: block;
      width: 100%;
      border-radius: 0.6rem;
      margin-bottom: 0.75rem;
    }
    .badge {
      display: inline-block;
      background-color: var(--Yellow);
      padding: 0.25rem 0.75rem;
      border-radius: 0.25rem;
      font-size: 0.875rem;
      font-weight: 800;
    }
    & h1 {
      font-size: 1.5rem;
      font-weight: 800;
      a {
        color: var(--Black);
        text-decoration: none;
        &:hover,
        &:focus-visible {
          color: var(--Yellow);
          outline: none;
        }
      }
    }
    & p {
      color: var(--Grey);
      line-height: 1.5;
    }
    .published-time {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--Grey);
    }
    & figure {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      & img {
        width: 32px;
        height: 32px;
        margin: 0;
        border-radius: 50%;
      }
      & h3 {
        font-size: 1rem;
        font-weight: bold;
      }
    }
  `;

  function BlogPreviewCard() {
    return article(
      { class: className },
      img({ src: "./assets/images/illustration-article.svg", alt: "" }),
      div(span({ class: "badge" }, "Learning")),
      div({ class: "published-time" }, "Published 21 Dec 2023"),
      h1(a({ href: "#" }, "HTML & CSS foundations")),
      p(
        "These languages are the backbone of every website, defining structure, content, and presentation."
      ),
      figure(
        img({
          class: "profile-picture",
          src: "./assets/images/image-avatar.webp",
          alt: "Greg Hooper",
        }),
        figcaption(h3("Greg Hooper"))
      )
    );
  }

  return { BlogPreviewCard };
}
