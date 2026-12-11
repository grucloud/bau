import { createContext } from "@grucloud/bau-ui/context";
import listDragDrop from "./listDragDrop";

const context = createContext();

const app = (context) => {
  const { bau, css } = context;
  const { div, h1, input, section } = bau.tags;
  const { ListDropDrop: ListDragDrop } = listDragDrop(context);

  const items = [
    { id: "1", title: "Card 1" },
    { id: "2", title: "Card 2" },
    { id: "3", title: "Card 3" },
  ];

  const Item = ({ title }) =>
    section(
      {
        class: css`
          border: 1px dotted green;
          margin: 1rem;
          text-align: center;
          background-color: lightcoral;
        `,
      },
      h1(title),
      input({ "aria-label": `${title} note`, placeholder: "A note" })
    );

  function App() {
    return div(
      ListDragDrop({
        items,
        renderItem: Item,
      })
    );
  }

  return { App };
};

const { App } = app(context);
document.getElementById("app").replaceChildren(App());
