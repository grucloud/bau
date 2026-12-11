import textViewer from "@grucloud/bau-ui/textViewer";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { TextViewer } = textViewer(context);

  const paragraph =
    "Bau renders on the next animation frame: a state changed several times in a row updates the page once. A reactive function reads the states it depends on, and runs again when one of them changes.";
  const text = Array.from({ length: 500 }, (_, i) =>
    i % 3 == 2 ? "" : `${i + 1}. ${paragraph}`
  ).join("\n");

  const Example = () =>
    section(
      // Long lines wrapped: their heights measured once shown
      TextViewer({
        text,
        title: "notes.md",
        wrap: true,
        style: "height: 20rem",
      })
    );

  return { Example };
};
