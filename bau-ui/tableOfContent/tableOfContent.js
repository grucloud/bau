export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { nav, ul, li, a } = bau.tags;
  const { headerSelector = "h2,h3" } = options;
  const activeHeadingId = bau.state("no");

  const className = css`
    grid-area: toc;
    position: sticky;
    right: 0;
    z-index: 1;
    top: calc(var(--header-height));
    height: fit-content;
    max-height: calc(100vh - var(--header-height));
    background-color: var(--background-color);
    border-left: 1px solid var(--color-emphasis-200);
    & ul {
      padding-left: 0rem;
      & ul {
        padding-left: 1rem;
      }
    }
    & li {
      display: block;
      &::before {
        content: "";
        border: 1px solid transparent;
        margin-right: 1rem;
        display: inline;
        height: 100%;
        vertical-align: middle;
      }
      &.active::before {
        transition: all 0.4s ease-in-out;
        border-color: var(--link-color);
      }
    }
    & a {
      font-size: 0.8rem;
      text-decoration: none;
      color: var(--color-content-secondary);
      &:hover {
        text-decoration: underline;
      }
      &.active {
        color: var(--link-color);
      }
    }
  `;

  const TocItem = ({ value, id, children }) => {
    const active = () => activeHeadingId.val == id;
    const link = a({
      class: () => [active() && "active"],
      href: `#${encodeURIComponent(id)}`,
      // The section read
      "aria-current": () => (active() ? "location" : "false"),
    });
    link.innerHTML = value;
    return li(
      { class: () => [active() && "active"] },
      link,
      children.length > 0 && ul(children.map(TocItem))
    );
  };

  // The headings in a tree: each one under the last heading of a higher
  // level before it
  const createToc = (contentEl) => {
    const root = { level: 0, children: [] };
    const parents = [root];
    for (const heading of contentEl.querySelectorAll(headerSelector)) {
      // The id of the heading, else its text: the target of the link
      if (!heading.id) {
        heading.id = heading.textContent;
      }
      //TODO
      if (heading.innerHTML.includes("<button")) continue;
      const node = {
        level: Number(heading.tagName[1]),
        value: heading.innerHTML,
        id: heading.id,
        children: [],
      };
      while (parents.at(-1).level >= node.level) parents.pop();
      parents.at(-1).children.push(node);
      parents.push(node);
    }
    return root.children;
  };

  function TableOfContent({
    size = options.size ?? "md",
    variant = options.variant ?? "plain",
    color = options.color ?? "neutral",
    contentEl,
    ...props
  }) {
    // The first heading not scrolled out at the top, once the scroll
    // pauses
    let timeoutId;
    const onscroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const activeHeading = [
          ...contentEl.querySelectorAll(headerSelector),
        ].find((heading) => {
          const { top, height } = heading.getBoundingClientRect();
          return top + height > 60;
        });
        if (activeHeading) {
          activeHeadingId.val = activeHeading.id;
        }
      }, 100);
    };

    return nav(
      {
        "aria-label": "Table of contents",
        ...props,
        class: [
          "tableOfContent",
          size,
          variant,
          color,
          className,
          options.class,
          props.class,
        ],
        bauMounted: (input) => {
          window.addEventListener("scroll", onscroll);
          props.bauMounted?.(input);
        },
        bauUnmounted: (input) => {
          window.removeEventListener("scroll", onscroll);
          props.bauUnmounted?.(input);
        },
      },
      ul(createToc(contentEl).map(TocItem))
    );
  }

  return { TableOfContent };
}
