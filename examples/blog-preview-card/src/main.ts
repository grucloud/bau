import { createContext, type Context } from "@grucloud/bau-ui/context";
import blogPreviewCard from "./blogPreviewCard";

import "./style.css";

const context = createContext();

const app = (context: Context) => {
  const { bau } = context;
  const { main } = bau.tags;

  const { BlogPreviewCard } = blogPreviewCard(context);

  function App() {
    return main(BlogPreviewCard());
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app")?.replaceChildren(App());
