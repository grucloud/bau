import { createContext } from "@grucloud/bau-ui/context";
import myComponent from "./myComponent";

const context = createContext();

const app = (context) => {
  const { bau, css } = context;
  const { div } = bau.tags;

  const { MyComponent } = myComponent(context);

  function App() {
    return div(MyComponent());
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app").replaceChildren(App());
