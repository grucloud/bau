// The letter and the label of a git status
const STATUS = {
  added: ["A", "Added"],
  modified: ["M", "Modified"],
  deleted: ["D", "Deleted"],
  renamed: ["R", "Renamed"],
  untracked: ["U", "Untracked"],
};

// The tree of the paths: a folder is { name, path, folders, files }, its
// path ends with "/", a file can have the same path without it
const buildTree = (entries) => {
  const root = { path: "", folders: new Map(), files: [] };
  for (const entry of entries) {
    const segments = entry.path.split("/");
    let folder = root;
    for (const name of segments.slice(0, -1)) {
      let child = folder.folders.get(name);
      if (!child) {
        child = {
          name,
          path: `${folder.path}${name}/`,
          folders: new Map(),
          files: [],
        };
        folder.folders.set(name, child);
      }
      folder = child;
    }
    folder.files.push({ ...entry, name: segments.at(-1) });
  }
  return root;
};

const byName = (a, b) =>
  a.name.localeCompare(b.name, undefined, { numeric: true });

// The rows shown, folders first: a folder holding a single folder and no
// file is shown with it, "src/utils"
const visibleRows = ({ root, collapsed }) => {
  const rows = [];
  const walk = (folder, depth, parent) => {
    for (let child of [...folder.folders.values()].sort(byName)) {
      let name = child.name;
      while (child.files.length == 0 && child.folders.size == 1) {
        child = child.folders.values().next().value;
        name = `${name}/${child.name}`;
      }
      rows.push({ path: child.path, name, depth, folder: true, parent });
      collapsed.has(child.path) || walk(child, depth + 1, child.path);
    }
    for (const file of [...folder.files].sort(byName))
      rows.push({ ...file, depth, parent });
  };
  walk(root, 0, undefined);
  return rows;
};

export default function (context, options = {}) {
  const { bau, css, window } = context;
  const { div, span, ul, li, button } = bau.tags;

  const className = css`
    display: flex;
    flex-direction: column;
    min-height: 0;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    & > header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--color-border-subtle);
      font-size: 0.85rem;
      & .count {
        margin-left: auto;
        color: var(--color-content-secondary);
        font-variant-numeric: tabular-nums;
      }
      & button {
        border: none;
        background: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: var(--global-radius);
        &:hover {
          background-color: var(--color-emphasis-100);
        }
      }
    }
    & > ul {
      list-style: none;
      margin: 0;
      padding: 0.25rem 0;
      overflow: auto;
      flex-grow: 1;
      /* Shrinks to the height of the tree: scrolls */
      min-height: 0;
      font-size: 0.85rem;
    }
    & li {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.125rem 0.5rem 0.125rem calc(0.5rem + var(--depth) * 0.75rem);
      cursor: pointer;
      white-space: nowrap;
      &:hover {
        background-color: var(--color-emphasis-100);
      }
      &[aria-selected="true"] {
        background-color: var(--color-emphasis-200);
      }
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
      & .chevron {
        display: inline-block;
        width: 1rem;
        text-align: center;
        transition: transform var(--transition-fast) linear;
      }
      &[aria-expanded="true"] .chevron {
        transform: rotate(90deg);
      }
      & .name {
        overflow: hidden;
        text-overflow: ellipsis;
        flex-grow: 1;
      }
      & .status {
        font-weight: var(--font-weight-semibold);
        font-size: 0.75rem;
      }
      &.added .status,
      &.untracked .status {
        color: var(--color-success);
      }
      &.modified .status {
        color: var(--color-warning);
      }
      &.deleted .status {
        color: var(--color-danger);
      }
      &.deleted .name {
        text-decoration: line-through;
      }
      &.renamed .status {
        color: var(--color-primary);
      }
    }
  `;

  // The control, returned with the component: one tree per factory, the
  // last one created. Kept when the tree is created again, for the files of
  // another diff: the folders collapsed, the file selected.
  const collapsed = new Set();
  // Bumped when the folders open or close: the rows read it
  const toggles = bau.state(0);
  // The file selected, its path
  const selectedPath = bau.state(null);
  // The row that takes the focus, its path: one row is in the tab order
  const activePath = bau.state(null);
  // The tree shown: { root, rows, element }
  let tree;

  // The parent folder of a path: "src/a/b.ts" and "src/a/" in "src/"
  const parentOf = (path) =>
    path.slice(0, path.lastIndexOf("/", path.length - 2) + 1);

  const refresh = () => {
    const rows = visibleRows({ root: tree.root, collapsed });
    tree.rows.val = rows;
    toggles.val++;
    // The active row hidden in a folder closed: the folder is active
    const shown = new Set(rows.map((row) => row.path));
    let path = activePath.val;
    while (path && !shown.has(path)) path = parentOf(path);
    activePath.val = path || null;
  };

  const folderPaths = () => {
    const paths = [];
    const walk = (folder) => {
      for (const child of folder.folders.values()) {
        paths.push(child.path);
        walk(child);
      }
    };
    walk(tree.root);
    return paths;
  };

  const expandAll = () => {
    collapsed.clear();
    refresh();
  };

  const collapseAll = () => {
    for (const path of folderPaths()) collapsed.add(path);
    refresh();
  };

  // The row of a path in the page, once rendered
  const rowOf = (path) =>
    [...tree.element.querySelectorAll("li")].find(
      (row) => row.dataset.path === path
    );

  // Selects a file: its folders are opened, it is scrolled into view
  const select = (path) => {
    let changed = false;
    for (
      let end = path.indexOf("/");
      end >= 0;
      end = path.indexOf("/", end + 1)
    )
      changed = collapsed.delete(path.slice(0, end + 1)) || changed;
    changed && refresh();
    selectedPath.val = path;
    activePath.val = path;
    window.requestAnimationFrame(() =>
      rowOf(path)?.scrollIntoView({ block: "nearest" })
    );
  };

  function FileTree({
    size = options.size ?? "md",
    variant = options.variant ?? "outline",
    color = options.color ?? "neutral",
    // The files: [{ path: "src/main.ts", status: "modified" }]; status:
    // added, modified, deleted, renamed or untracked, none for a file tree
    entries,
    // Called with the path of the file selected by the user
    onSelect,
    // The title of the header
    title = "Files",
    "aria-label": ariaLabel = title,
    ...props
  }) {
    const root = buildTree(entries);
    const rows = bau.state(visibleRows({ root, collapsed }));
    tree = { root, rows };
    // Another tree: its active row, if it has it, or the first
    rows.val.some((row) => row.path === activePath.val) ||
      (activePath.val = null);
    const allExpanded = () => (toggles.val, collapsed.size == 0);

    const toggle = (path) => {
      collapsed.has(path) ? collapsed.delete(path) : collapsed.add(path);
      refresh();
    };

    const focusRow = (path) => {
      activePath.val = path;
      rowOf(path)?.focus();
    };

    // The keyboard of a tree, as in the ARIA tree pattern
    const onkeydown = (event) => {
      const all = rows.val;
      const index = all.findIndex(
        (row) => row.path === event.target.dataset.path
      );
      // Only the rows take the focus: a key comes from a row
      const row = all[index];
      const expanded = row.folder && !collapsed.has(row.path);
      const go = {
        ArrowDown: () => all[index + 1] && focusRow(all[index + 1].path),
        ArrowUp: () => all[index - 1] && focusRow(all[index - 1].path),
        Home: () => focusRow(all[0].path),
        End: () => focusRow(all.at(-1).path),
        ArrowRight: () =>
          row.folder &&
          (expanded ? focusRow(all[index + 1].path) : toggle(row.path)),
        ArrowLeft: () =>
          expanded
            ? toggle(row.path)
            : row.parent !== undefined && focusRow(row.parent),
        Enter: () => activate(row),
        " ": () => activate(row),
      }[event.key];
      if (!go) return;
      event.preventDefault();
      go();
    };

    const activate = (row) => {
      if (row.folder) return toggle(row.path);
      select(row.path);
      onSelect?.(row.path);
    };

    const Row = (row) => {
      const { path, name, depth, folder, status } = row;
      const [letter, label] = STATUS[status] ?? [];
      return li(
        {
          role: "treeitem",
          "data-path": path,
          class: status,
          style: `--depth: ${depth}`,
          title: path,
          "aria-level": depth + 1,
          "aria-expanded": folder
            ? () => (toggles.val, !collapsed.has(path))
            : undefined,
          "aria-selected": folder ? undefined : () => selectedPath.val === path,
          // The active row, or the first one
          tabindex: () =>
            (activePath.val ?? rows.val[0]?.path) === path ? 0 : -1,
          onclick: () => {
            activePath.val = path;
            activate(row);
          },
        },
        span({ class: "chevron", "aria-hidden": "true" }, folder ? "›" : ""),
        span({ class: "name" }, name),
        letter && span({ class: "status", title: label }, letter)
      );
    };

    tree.element = div(
      {
        ...props,
        class: [
          "fileTree",
          className,
          color,
          variant,
          size,
          options.class,
          props.class,
        ],
      },
      bau.tags.header(
        span(title),
        span({ class: "count" }, entries.length),
        root.folders.size > 0 &&
          button(
            {
              type: "button",
              onclick: () => (allExpanded() ? collapseAll() : expandAll()),
              "aria-label": () =>
                allExpanded() ? "Collapse all folders" : "Expand all folders",
              title: () =>
                allExpanded() ? "Collapse all folders" : "Expand all folders",
            },
            () => (allExpanded() ? "⊟" : "⊞")
          )
      ),
      bau.loop(
        rows,
        ul({ role: "tree", "aria-label": ariaLabel, onkeydown }),
        Row,
        { key: (row) => row.path }
      )
    );
    return tree.element;
  }

  return {
    FileTree,
    select,
    selectedPath,
    expandAll,
    collapseAll,
  };
}
