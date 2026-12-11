import { createContext, type Context } from "@grucloud/bau-ui/context";
import productPreviewCard from "./productPreviewCard";

import "./style.css";

const context = createContext();

const app = (context: Context) => {
  const { bau } = context;
  const { main } = bau.tags;

  const { ProductPreviewCard } = productPreviewCard(context);

  function App() {
    return main(ProductPreviewCard());
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app")?.replaceChildren(App());
