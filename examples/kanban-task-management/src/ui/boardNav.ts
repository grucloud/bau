// The list of the boards, with the button to add one and the theme switch:
// in the sidebar, and in the menu of the mobile header.

import type { AppContext } from "../context";
import Icon from "./icons";
import themeToggle from "./themeToggle";

export default function boardNav(context: AppContext) {
  const { bau, css, config, stores, router } = context;
  const { nav, h2, ul, li, a, button, div } = bau.tags;
  const { board: boardStore } = stores;
  const { ThemeToggle } = themeToggle(context);

  const className = css`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 0;
    & h2 {
      padding: 0 1.5rem 0 2rem;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      color: var(--muted);
      text-transform: uppercase;
    }
    & nav {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-height: 0;
    }
    & ul {
      overflow-y: auto;
    }
    & a,
    & .new-board {
      display: flex;
      align-items: center;
      gap: 1rem;
      width: calc(100% - 1.5rem);
      min-height: 3rem;
      padding: 0 1.5rem 0 2rem;
      border: none;
      border-radius: 0 999px 999px 0;
      background: none;
      color: var(--muted);
      font-size: 0.9375rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
        color: var(--accent);
      }
    }
    & a[aria-current="page"] {
      background-color: var(--accent);
      color: #fff;
    }
    & .new-board {
      color: var(--accent);
    }
    & .theme {
      margin: auto 1.5rem 0;
    }
  `;

  // The board shown: the one of the path, else the first one
  const currentId = () => {
    const match = router.location.val.pathname.match(/^\/board\/([^/]+)/);
    return match ? decodeURIComponent(match[1]) : boardStore.boards.val[0]?.id;
  };

  // onCreateBoard: opens the form of a new board, a dialog of the layout.
  // onClose: in the boards menu of the mobile header, closes it, after a link
  // or the button of a new board; none in the sidebar.
  function BoardNav({ onCreateBoard, onClose }: { onCreateBoard: () => void; onClose?: () => void }) {
    return div(
      { class: className },
      nav(
        { "aria-labelledby": "boards-title" },
        h2({ id: "boards-title" }, () => `All boards (${boardStore.boards.val.length})`),
        () =>
          ul(
            { role: "list", "aria-label": "Boards" },
            boardStore.boards.val.map((board) =>
              li(
                a(
                  {
                    href: `${config.base}/board/${encodeURIComponent(board.id)}`,
                    "aria-current": () => (currentId() == board.id ? "page" : "false"),
                    onclick: () => onClose?.(),
                  },
                  Icon("board", 16),
                  board.name,
                ),
              ),
            ),
          ),
        button(
          {
            type: "button",
            class: "new-board",
            onclick: () => {
              onClose?.();
              onCreateBoard();
            },
          },
          Icon("board", 16),
          "+ Create New Board",
        ),
      ),
      div({ class: "theme" }, ThemeToggle()),
    );
  }

  return { BoardNav };
}
