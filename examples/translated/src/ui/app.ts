import type { AppContext } from "../context";
import appFooter from "./appFooter";
import appHeader from "./appHeader";
import appMain from "./appMain";

// The page: its header, its content and its footer
export default function app(context: AppContext) {
  const { bau, css } = context;
  const { div } = bau.tags;
  const { AppHeader } = appHeader(context);
  const { AppMain } = appMain(context);
  const { AppFooter } = appFooter(context);

  // The footer at the bottom of the window, below a short content
  const className = css`
    display: grid;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
  `;

  function App() {
    return div({ class: className }, AppHeader(), AppMain(), AppFooter());
  }

  return { App };
}
