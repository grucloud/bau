import collapsible from "../collapsible";

const treeAddParent =
  ({ parent, grandParent }) =>
  (tree) => {
    const { children = [], ...othersTreeProps } = tree;
    const result = { ...othersTreeProps };
    result.children = children?.map(
      treeAddParent({ parent: tree, grandParent: parent })
    );
    if (parent) {
      parent.parent = grandParent;
    }
    result.parent = parent;
    return result;
  };

const createStyles = ({ css, createGlobalStyles }) => {
  createGlobalStyles`
:root {
  --treeview-link-padding-horizontal: 2rem;
  --treeview-link-padding-vertical: 0.375rem;
}
`;

  const nav = css`
    font-weight: var(--font-weight-semibold);
    overflow-x: hidden;
    display: inline-flex;
    &.solid div:hover {
      filter: brightness(var(--brightness-hover-always));
    }
    & ul {
      display: block;
      list-style: none;
      margin: 0;
      padding-left: 0;
      overflow: hidden;
      background: inherit;
      & > li {
        padding-left: var(--treeview-link-padding-horizontal);
        border-radius: 0.25rem;
        background: inherit;
        & .header {
          width: 100%;
          /* The chevron is the button */
          &::before {
            display: none;
          }
          & .toggle {
            border: none;
            background: none;
            color: inherit;
            font: inherit;
            line-height: 1rem;
            padding: 0.5rem;
            /* WCAG 2.5.8, the size of a target */
            min-width: 24px;
            cursor: pointer;
            &::before {
              content: "\u203A";
              display: inline-block;
              transition: transform var(--transition-fast) linear;
            }
            &[aria-expanded="true"]::before {
              transform: rotate(90deg);
            }
            &:focus-visible {
              outline: 2px solid var(--color-primary);
              outline-offset: -2px;
            }
          }
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: inherit;
          &:hover {
            filter: brightness(var(--brightness-hover));
          }
        }
        /* The item, with its children or not: in the color of the tree */
        & .item {
          & a,
          & span {
            display: flex;
            flex-grow: 1;
            text-decoration: none;
            text-align: left;
            color: inherit;
          }
        }
      }
    }
    & > ul > li {
      padding-left: 0rem;
    }
  `;

  return {
    nav,
  };
};

export default function (context, options) {
  const { bau, css, createGlobalStyles } = context;
  const { renderMenuItem } = options;
  const { ul, li, nav, div, button } = bau.tags;

  const styles = createStyles({ css, createGlobalStyles });

  const { Collapsible } = collapsible(context);

  const Tree =
    ({ depth = 1, maxDepth, parent, color, variant, size }) =>
    (item) => {
      const { children, expanded } = item;
      const expandable = children.length > 0 && depth < maxDepth;

      // The item, and the button that expands its children: the item can be
      // a link, or hold a checkbox
      const Header = () => {
        const itemEl = renderMenuItem({ item, parent, depth });
        return div(
          {
            class: [
              "item",
              css`
                cursor: ${expandable ? "pointer" : "auto"};
                display: inline-flex;
                justify-content: flex-start;
                align-items: center;
                width: 100%;
              `,
            ],
          },
          expandable &&
            button({
              type: "button",
              class: "toggle",
              "aria-label": itemEl.textContent.trim() || "Toggle",
            }),
          itemEl
        );
      };

      const Content = () =>
        ul(
          {
            class: [color, size],
          },
          children.map(Tree({ depth: depth + 1, maxDepth, parent: item }))
        );
      return li(
        expandable ? Collapsible({ expanded, Header, Content }) : Header()
      );
    };

  function TreeView({
    tree,
    maxDepth = Infinity,
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    ...otherProps
  }) {
    return nav(
      {
        class: [
          styles.nav,
          size,
          variant,
          color,
          options?.class,
          otherProps.class,
        ],
      },
      ul(
        Tree({ maxDepth, color, variant, size })(treeAddParent({})({ ...tree }))
      )
    );
  }

  return { TreeView };
}
