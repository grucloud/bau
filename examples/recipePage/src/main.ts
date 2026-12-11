import { createContext, type Context } from "@grucloud/bau-ui/context";
import recipePage from "./recipePage";

import "./style.css";

const context = createContext();

const app = (context: Context) => {
  const { bau } = context;
  const { main } = bau.tags;

  const { RecipePage } = recipePage(context);

  function App() {
    return main(RecipePage());
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app")?.replaceChildren(App());
