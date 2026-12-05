export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { div, ul, li } = bau.tags;

  const className = css`
    display: block;
    height: 20rem;
    overflow-y: auto;
    position: relative;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    & > ul {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    & > ul > li {
      position: absolute;
      left: 0;
      right: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
  `;

  return function VirtualList({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    // The items, a state of an array
    items,
    // The element of an item: Item(item, index)
    Item,
    // The height of a row in px, the same for all
    itemHeight = options.itemHeight ?? 40,
    // The rows rendered before and after those in view
    overscan = options.overscan ?? 5,
    ...props
  }) {
    // The rows rendered, from start to end, excluded. A scroll renders them
    // again only when the rows in view are not all rendered.
    const start = bau.state(0);
    const end = bau.state(0);
    let observer;

    const update = (element) => {
      const first = Math.floor(element.scrollTop / itemHeight);
      const last = Math.ceil(
        (element.scrollTop + element.clientHeight) / itemHeight
      );
      if (first < start.val || last > end.val) {
        start.val = Math.max(0, first - overscan);
        end.val = last + overscan;
      }
    };

    return div(
      {
        // Scrolled by the keyboard: arrows, page up and down, home, end
        tabindex: 0,
        ...props,
        class: [
          "virtualList",
          className,
          color,
          variant,
          size,
          options.class,
          props.class,
        ],
        onscroll: (event) => update(event.currentTarget),
        bauMounted: ({ element }) => {
          // The height of the list, known once in the document, and when it
          // changes
          observer = new window.ResizeObserver(() => update(element));
          observer.observe(element);
        },
        bauUnmounted: () => observer.disconnect(),
      },
      () => {
        const all = items.val;
        const last = Math.min(end.val, all.length);
        const rows = [];
        for (let index = start.val; index < last; index++) {
          rows.push(
            li(
              {
                style: `top: ${index * itemHeight}px; height: ${itemHeight}px`,
                // The position of the row in the whole list, for the screen
                // readers
                "aria-setsize": all.length,
                "aria-posinset": index + 1,
              },
              Item(all[index], index)
            )
          );
        }
        return ul({ style: `height: ${all.length * itemHeight}px` }, rows);
      }
    );
  };
}
