// Landing page: the value of the product, and one way in.
// Frontend-only version of the challenge: no account, so a single
// "Open your front page" call to action instead of sign up / guest.

import type { App } from "../app";
import { href } from "../router";

export default function createLanding(app: App) {
  const { Icon } = app;
  const { bau, css } = app.context;
  const { div, header, main, footer, section, h1, h2, h3, p, a, span, ul, li } = bau.tags;

  const className = css`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(60rem 30rem at 80% -10%, var(--color-accent-subtle), transparent 70%),
      var(--color-bg-primary);
    .landing-header,
    main,
    footer {
      width: min(100% - 2 * var(--space-6), var(--page-max-width));
      margin-inline: auto;
    }
    .landing-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-5) 0;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-text-primary);
      font-weight: var(--font-bold);
      font-size: 1.125rem;
      text-decoration: none;
    }
    .mark {
      display: grid;
      place-items: center;
      width: 1.75rem;
      height: 1.75rem;
      border-radius: var(--radius-md);
      background-color: var(--color-accent);
      color: #fff;
    }
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
      align-items: center;
      gap: var(--space-12);
      padding: var(--space-16) 0 var(--space-20);
    }
    .eyebrow {
      font-size: var(--text-sm);
      font-weight: var(--font-semibold);
      color: var(--color-accent);
    }
    h1 {
      margin-top: var(--space-3);
      font-size: var(--text-3xl);
      font-weight: var(--font-bold);
      line-height: var(--leading-tight);
      letter-spacing: -0.02em;
      @media (min-width: 64rem) {
        font-size: 3rem;
      }
    }
    .lead {
      margin-top: var(--space-5);
      font-size: 1.125rem;
      color: var(--color-text-secondary);
      max-width: 34rem;
    }
    .cta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-3);
      margin-top: var(--space-8);
      .btn {
        min-height: 2.75rem;
        padding: 0 var(--space-5);
        font-size: var(--text-base);
      }
    }
    .note {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    /* A preview of the product, in HTML: no screenshot to load */
    .preview {
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl);
      background-color: var(--color-surface);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      font-size: var(--text-sm);
    }
    .preview-bar {
      display: flex;
      gap: 0.375rem;
      padding: var(--space-3) var(--space-4);
      border-bottom: 1px solid var(--color-border);
      span {
        width: 0.625rem;
        height: 0.625rem;
        border-radius: var(--radius-full);
        background-color: var(--color-border);
      }
    }
    .preview-body {
      display: grid;
      grid-template-columns: 9rem 1fr;
    }
    .preview-nav {
      padding: var(--space-3);
      border-right: 1px solid var(--color-border);
      background-color: var(--color-bg-secondary);
      color: var(--color-text-secondary);
      font-size: var(--text-xs);
      li {
        display: flex;
        justify-content: space-between;
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-sm);
      }
      li:first-child {
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
        font-weight: var(--font-medium);
      }
    }
    .preview-items li {
      position: relative;
      padding: var(--space-3) var(--space-4) var(--space-3) var(--space-6);
      border-bottom: 1px solid var(--color-border-subtle);
      &::before {
        content: "";
        position: absolute;
        left: var(--space-3);
        top: 1.15rem;
        width: 0.4rem;
        height: 0.4rem;
        border-radius: var(--radius-full);
        background-color: var(--color-unread-indicator);
      }
      &.read::before {
        display: none;
      }
      .source {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
      }
      .title {
        font-weight: var(--font-semibold);
        color: var(--color-text-primary);
      }
      &.read .title {
        color: var(--color-text-secondary);
        font-weight: var(--font-medium);
      }
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .features {
      padding-bottom: var(--space-20);
      h2 {
        font-size: var(--text-2xl);
        font-weight: var(--font-semibold);
        line-height: var(--leading-tight);
        text-align: center;
      }
      ul {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
        gap: var(--space-6);
        margin-top: var(--space-10);
      }
      li {
        padding: var(--space-6);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background-color: var(--color-surface);
      }
      .feature-icon {
        display: inline-grid;
        place-items: center;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-md);
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
      }
      h3 {
        margin-top: var(--space-4);
        font-size: var(--text-base);
        font-weight: var(--font-semibold);
      }
      p {
        margin-top: var(--space-2);
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    footer {
      margin-top: auto;
      padding: var(--space-6) 0;
      border-top: 1px solid var(--color-border);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    @media (max-width: 56rem) {
      .hero {
        grid-template-columns: minmax(0, 1fr);
        padding-top: var(--space-8);
        gap: var(--space-10);
      }
      h1 {
        font-size: var(--text-2xl);
      }
    }
    @media (max-width: 30rem) {
      .preview-body {
        grid-template-columns: 1fr;
      }
      .preview-nav {
        display: none;
      }
    }
  `;

  const FEATURES = [
    {
      icon: "rss" as const,
      title: "Every source in one place",
      text: "RSS and Atom feeds from blogs, newsletters and changelogs, in one calm, scannable list.",
    },
    {
      icon: "folder" as const,
      title: "Organized your way",
      text: "Categories, unread counts and a digest of what's new since your last visit.",
    },
    {
      icon: "bookmark" as const,
      title: "Read now, or later",
      text: "A clean reader view without ads or trackers, and a saved list for the long reads.",
    },
    {
      icon: "keyboard" as const,
      title: "Fast with the keyboard",
      text: "J and K to move, S to save, M to mark as read, / to search. Press ? to see them all.",
    },
  ];

  const PREVIEW = [
    { source: "Josh W. Comeau · 2h ago", title: "The surprising truth about container queries" },
    { source: "Cloudflare Blog · 3h ago", title: "How we cut tail latency with edge caching" },
    { source: "Simon Willison · 5h ago", title: "Building RAG systems that work in production", read: true },
    { source: "Smashing Magazine · yesterday", title: "A practical guide to colorblind-friendly design", read: true },
  ];

  return function Landing() {
    document.title = "Frontpage · Your front page for tech content";
    return div(
      { class: className },
      header(
        { class: "landing-header" },
        a({ class: "logo", href: href({ name: "landing" }) }, span({ class: "mark" }, Icon("rss", { size: 16 })), "Frontpage"),
        a({ class: "btn", href: href({ name: "all" }) }, "Open the app"),
      ),
      main(
        section(
          { class: "hero", "aria-labelledby": "hero-title" },
          div(
            p({ class: "eyebrow" }, "Feed reader"),
            h1({ id: "hero-title" }, "Your personalized front page for tech content"),
            p(
              { class: "lead" },
              "Follow the blogs, newsletters and publications you care about, and keep up with them in one quiet place. No algorithm, no noise: your sources, your categories, your pace.",
            ),
            div(
              { class: "cta" },
              a({ class: "btn btn-primary", href: href({ name: "all" }) }, "Open your front page", Icon("right", { size: 18 })),
              a({ class: "btn", href: href({ name: "feeds" }) }, Icon("upload", { size: 16 }), "Import OPML"),
            ),
            p({ class: "note" }, "Starts with 19 curated feeds. No account: everything stays in this browser."),
          ),
          div(
            { class: "preview", "aria-hidden": "true" },
            div({ class: "preview-bar" }, span(), span(), span()),
            div(
              { class: "preview-body" },
              ul(
                { class: "preview-nav" },
                li(span("All items"), span("47")),
                li(span("Frontend"), span("14")),
                li(span("Design"), span("11")),
                li(span("Backend"), span("8")),
                li(span("AI & ML"), span("8")),
              ),
              ul(
                { class: "preview-items" },
                PREVIEW.map(({ source, title, read }) =>
                  li({ class: read ? "read" : "" }, div({ class: "source" }, source), div({ class: "title" }, title)),
                ),
              ),
            ),
          ),
        ),
        section(
          { class: "features", "aria-labelledby": "features-title" },
          h2({ id: "features-title" }, "Built for people who read for a living"),
          ul(
            { role: "list" },
            FEATURES.map(({ icon, title, text }) =>
              li(span({ class: "feature-icon" }, Icon(icon, { size: 20 })), h3(title), p(text)),
            ),
          ),
        ),
      ),
      footer(
        "A ",
        a({ href: "https://www.frontendmentor.io", target: "_blank", rel: "noopener noreferrer" }, "Frontend Mentor"),
        " product challenge, built with ",
        a({ href: "https://github.com/grucloud/bau", target: "_blank", rel: "noopener noreferrer" }, "bau.js"),
        ".",
      ),
    );
  };
}
