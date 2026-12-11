import animate from "../animate/animate.js";
import button from "../button/button.js";
import list from "../list/list.js";

const animationDuration = "0.3s";

const treeAddParent =
  ({ parent, grandParent }) =>
  (tree) => {
    const { children, ...othersTreeProps } = tree;
    const result = { ...othersTreeProps };
    result.children = children?.map(
      treeAddParent({ parent: tree, grandParent: parent })
    );
    if (parent) {
      parent.parentTree = grandParent;
    }
    result.parentTree = parent;
    return result;
  };

const findSubTree = (initialPathname) => (tree) => {
  if (!initialPathname) {
    return tree;
  }
  if (tree?.data?.href == initialPathname) {
    return tree.children ? tree : tree.parentTree;
  }
  if (!tree.children) {
    return;
  }
  for (const child of tree.children) {
    const result = findSubTree(initialPathname)(child);
    if (result) {
      return result;
    }
  }
};

export default function (context, options = {}) {
  const { bau, css, keyframes, window, config } = context;
  const { base = "", hashBased = false } = options;
  const baseUrl = `${config?.base ?? ""}${base}`;
  const backHref = (currentTree) =>
    currentTree.parentTree.data?.href ??
    currentTree.parentTree.children[0].data.href;

  const renderHeaderDefault = ({ variant, color, size, currentTree, data }) =>
    header(
      Button(
        {
          variant,
          color,
          size,
          href: `${baseUrl}${backHref(currentTree)}`,
          class: css`
            flex-grow: 0;
          `,
          "data-buttonback": true,
          "aria-label": "Back",
        },
        "\u2190"
      ),
      Button(
        {
          variant,
          color,
          size,
          href: `${baseUrl}${data.href}`,
          class: css`
            flex-grow: 1;
          `,
          "data-ischild": true,
        },
        data.name
      )
    );

  const renderMenuItemDefault = ({
    size,
    subTree: {
      data: { name, href },
      children = [],
    },
    isCurrent,
  }) =>
    Button(
      {
        size,
        href: `${baseUrl}${href}`,
        "data-ischild": !children.length,
        "aria-current": () => (isCurrent() ? "page" : "false"),
      },
      name
    );

  const isActiveDefault = ({ pathname, subTree }) =>
    pathname === subTree?.data?.href;

  const {
    renderHeader = renderHeaderDefault,
    renderMenuItem = renderMenuItemDefault,
    isActive = isActiveDefault,
  } = options;

  const { li, nav, div, header, a } = bau.tags;
  const { Animate } = animate(context);
  const { List } = list(context);

  const { Button } = button(context, {
    class: css`
      &.button {
        justify-content: flex-start;
      }
    `,
  });
  const hideToLeft = keyframes`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(-100%);
      opacity: 0;
    }
  `;
  const hideToRight = keyframes`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  `;
  // By direction, 1 to a child, -1 back: the menu that hides, the one that
  // shows. None for 0, a leaf.
  const animations = {
    1: [
      `${hideToLeft} ${animationDuration}`,
      `${hideToRight} ${animationDuration} reverse`,
    ],
    [-1]: [
      `${hideToRight} ${animationDuration}`,
      `${hideToLeft} ${animationDuration} reverse`,
    ],
  };

  const className = css`
    font-weight: var(--font-weight-semibold);
    overflow: hidden;
    position: relative;
    & header {
      display: flex;
      align-items: center;
      font-weight: var(--font-weight-bold);
      & a {
        padding: 0.6rem;
        border-radius: 0;
        font-weight: 600;
      }
    }
    & a,
    & ul {
      border-width: 0 !important;
      box-shadow: none !important;
    }
    & ul {
      overflow: hidden;
      & .has-children {
        &::after {
          content: "\u203A";
          padding: 0 0.5rem 0 0.5rem;
        }
      }
      & li {
        padding: 0;
        & a {
          width: 100%;
        }
      }
    }
  `;
  const renderListDefault = ({
    children,
    pathnameState,
    variant,
    color,
    size,
  }) =>
    List(
      { class: [variant, color, size] },
      children.map((subTree) => {
        // The page shown
        const isCurrent = () =>
          isActive({ pathname: pathnameState.val, subTree });
        return li(
          {
            class: () => [
              subTree.children && "has-children",
              isCurrent() && "active",
            ],
          },
          renderMenuItem({ variant, color, size, subTree, isCurrent })
        );
      })
    );

  const Menu = ({ variant, color, size, currentTree, pathnameState }) => {
    const { children, parentTree, data, renderList } = currentTree;
    return div(
      { class: ["drillDownMenu", variant, color, size] },
      parentTree && renderHeader({ variant, color, size, data, currentTree }),
      children && renderList
        ? renderList({
            renderListDefault,
            children,
            pathnameState,
            variant,
            color,
            size,
          })
        : renderListDefault({ children, pathnameState, variant, color, size })
    );
  };

  const findInitialTree = ({ tree, pathname }) => {
    let currentTree = treeAddParent({})({ ...tree });
    let subTree = findSubTree(pathname)(currentTree);
    if (!subTree) {
      //console.error("drilldown no sub tree", pathname);
      subTree = currentTree;
    }
    return subTree;
  };

  const pathFromHref = ({ target }) => {
    let path = `${target
      .closest("a")
      .pathname.replace(".md", "")
      .replace(baseUrl, "")}${target.hash}`;

    if (!hashBased) {
      path = path.replace(target.hash, "");
    }
    return path;
  };

  function DrillDownMenu(props) {
    const {
      size = options.size ?? "md",
      variant = options.variant ?? "plain",
      color = options.color ?? "neutral",
      tree,
      ...otherProps
    } = props;

    const pathnameState = bau.state(
      window.location.pathname.replace(baseUrl, "")
    );

    let _currentTree = findInitialTree({
      tree,
      pathname: pathnameState.val,
    });
    const nodeNameState = bau.state(JSON.stringify(_currentTree.data));

    let _direction;
    // A link of the menu, or of the page, shows the menu of its page
    const onclickDocument = (navEl) => (event) => {
      const { target } = event;
      const anchor = target.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        href &&
        !href.startsWith("http") &&
        !href.startsWith("#") &&
        !href.startsWith("?")
      ) {
        const previousTree = _currentTree;
        const previousNodeName = nodeNameState.val;
        _currentTree = findInitialTree({
          tree,
          pathname: pathFromHref(event),
        });
        nodeNameState.val = JSON.stringify(_currentTree.data);
        pathnameState.val = pathFromHref({ target });
        // Another menu is shown
        if (
          nodeNameState.val != previousNodeName &&
          navEl.contains(window.document.activeElement)
        ) {
          focusAfterRender({ navEl, previousTree });
        }
      }
    };

    // The link that had the focus is gone with its menu: the focus goes to
    // the item left when going back, else to the first item
    const focusAfterRender = ({ navEl, previousTree }) =>
      window.requestAnimationFrame(() => {
        const menuEl = navEl.querySelector(".drillDownMenu:not([cloned])");
        const links = [...menuEl.querySelectorAll("li a[href]")];
        const previousHref = `${baseUrl}${previousTree.data?.href}`;
        const linkEl =
          (_direction == -1 &&
            links.find((link) => link.getAttribute("href") == previousHref)) ||
          links[0] ||
          menuEl.querySelector("a[href]");
        linkEl?.focus();
      });

    let documentListener;
    // The direction of the link clicked: back, to a child, or a leaf
    const onclick = (event) => {
      const { buttonback, ischild } = event.target.dataset;
      if (buttonback == "true") {
        _direction = -1;
      } else if (ischild != undefined) {
        _direction = ischild == "true" ? 0 : 1;
      }
    };

    return nav(
      {
        "aria-label": "Menu",
        ...otherProps,
        class: [
          className,
          variant,
          color,
          size,
          options?.class,
          otherProps.class,
        ],
        onclick,
        bauMounted: (input) => {
          documentListener = onclickDocument(input.element);
          window.document.addEventListener("click", documentListener);
          otherProps.bauMounted?.(input);
        },
        bauUnmounted: (input) => {
          window.document.removeEventListener("click", documentListener);
          otherProps.bauUnmounted?.(input);
        },
      },
      Animate(
        {
          animationHide: () => animations[_direction]?.[0] ?? "",
          animationShow: () => animations[_direction]?.[1] ?? "",
        },
        bau.bind({
          deps: [nodeNameState],
          render: () => () =>
            Menu({
              variant,
              color,
              size,
              currentTree: _currentTree,
              pathnameState,
            }),
        })
      )
    );
  }

  return { DrillDownMenu };
}
