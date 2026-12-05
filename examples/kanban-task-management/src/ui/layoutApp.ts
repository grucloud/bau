// The layout: the sidebar with the boards, which can be hidden on a large
// screen, and the page. On a small screen, the boards are in the menu of the
// page header.

import type { State } from "@grucloud/bau";
import type { AppContext } from "../context";
import boardFormDialog, { type BoardFormInput } from "./boardFormDialog";
import boardNav from "./boardNav";
import dialog, { openDialog } from "./dialog";
import Icon from "./icons";
import logo from "./logo";

export default function layoutApp(context: AppContext) {
  const { bau, css } = context;
  const { div, aside, main, button } = bau.tags;
  // Created once: the sidebar and the boards menu share its theme switch
  const BoardNav = boardNav(context);
  // The boards menu: under the mobile header, its items edge to edge
  const BoardsMenuDialog = dialog(context, { class: "flush" });
  const BoardFormDialog = boardFormDialog(context);
  const Logo = logo(context);

  // Hidden by the user, on a tablet or a desktop
  const sidebarHidden = bau.state(false);

  const className = css`
    display: grid;
    grid-template-columns: 1fr;
    height: 100vh;
    height: 100dvh;
    & > aside {
      display: none;
    }
    & > main {
      min-width: 0;
      min-height: 0;
    }
    @media (min-width: 40rem) {
      grid-template-columns: var(--sidebar-width) 1fr;
      &.sidebar-hidden {
        grid-template-columns: 1fr;
        & > aside {
          display: none;
        }
      }
      & > aside {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        min-height: 0;
        padding-bottom: 2rem;
        border-right: 1px solid var(--line);
        background-color: var(--surface);
      }
    }
    & .logo {
      display: flex;
      align-items: center;
      height: var(--header-height);
      padding: 0 2rem;
      flex-shrink: 0;
    }
    & .sidebar-nav {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      & > * {
        flex: 1;
      }
    }
    & .hide-sidebar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: calc(100% - 1.5rem);
      min-height: 3rem;
      padding: 0 1.5rem 0 2rem;
      border: none;
      border-radius: 0 999px 999px 0;
      background: none;
      color: var(--muted);
      font-size: 0.9375rem;
      font-weight: 700;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
        color: var(--accent);
      }
    }
    & .show-sidebar {
      display: none;
    }
    @media (min-width: 40rem) {
      &.sidebar-hidden .show-sidebar {
        display: grid;
        place-items: center;
        position: fixed;
        left: 0;
        bottom: 2rem;
        z-index: 10;
        width: 3.5rem;
        height: 3rem;
        border: none;
        border-radius: 0 999px 999px 0;
        background-color: var(--accent);
        color: #fff;
        cursor: pointer;
        &:hover {
          background-color: var(--accent-hover);
        }
      }
    }
  `;

  // The form of a new board, opened from the sidebar and the boards menu
  const newBoard = bau.state<BoardFormInput | undefined>(undefined);
  const newBoardDialogEl = BoardFormDialog({ content: newBoard });
  const createBoard = () => openDialog(newBoardDialogEl, newBoard, {});

  // The boards menu of the mobile header, opened by the board page
  const boardsMenuDialogEl = BoardsMenuDialog(
    { id: "boards-menu", "aria-label": "Boards" },
    BoardNav({ onCreateBoard: createBoard }),
  );
  context.openBoardsMenu = () => boardsMenuDialogEl.showModal();

  // The button that hides the sidebar, and the one that shows it again,
  // rendered when it is shown, hidden. The one that appears gets the focus,
  // once the user has clicked one of them.
  let toggled = false;
  const focusIfToggled = ({ element }: { element: HTMLElement }) => toggled && element.focus();
  const toggle = (hidden: boolean) => {
    toggled = true;
    sidebarHidden.val = hidden;
  };

  // The page in its outlet, set by the router
  return function LayoutApp({ outlet }: { outlet: State<HTMLElement> }) {
    return div(
      { class: () => [className, sidebarHidden.val ? "sidebar-hidden" : ""] },
      aside(
        { "aria-label": "Sidebar" },
        div({ class: "logo" }, Logo()),
        div({ class: "sidebar-nav" }, BoardNav({ onCreateBoard: createBoard })),
        () =>
          sidebarHidden.val
            ? div()
            : button(
                { type: "button", class: "hide-sidebar", bauMounted: focusIfToggled, onclick: () => toggle(true) },
                Icon("eyeOff", 18),
                "Hide Sidebar",
              ),
      ),
      main({ id: "main" }, () => outlet.val),
      () =>
        sidebarHidden.val
          ? button(
              {
                type: "button",
                class: "show-sidebar",
                "aria-label": "Show Sidebar",
                bauMounted: focusIfToggled,
                onclick: () => toggle(false),
              },
              Icon("eye", 18),
            )
          : div(),
      boardsMenuDialogEl,
      newBoardDialogEl,
    );
  };
}
