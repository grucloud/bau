import { createContext, type Context } from "@grucloud/bau-ui/context";
import multiStepForm from "./multiStepForm";

import "./style.css";

const context = createContext();

const app = (context: Context) => {
  const { bau } = context;
  const { main } = bau.tags;

  const { MultiStepForm } = multiStepForm(context);

  function App() {
    return main(MultiStepForm());
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app")?.replaceChildren(App());
