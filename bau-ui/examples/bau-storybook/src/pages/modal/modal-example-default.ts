import modal from "@grucloud/bau-ui/modal";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { form, section, main, header, footer, p } = bau.tags;

  const color = "neutral";

  const { Button } = button(context, { color });
  // The dialog, and its control: open() shows it, close() closes it
  const { Modal, open, close } = modal(context);

  const Content = () =>
    main(
      Array(10)
        .fill("")
        .map((_, k) => p(k + 1, ". Some text here" /*faker.lorem.paragraph()*/))
    );

  const Example = () => {
    return section(
      Button(
        {
          variant: "solid",
          onclick: open,
        },
        "OPEN MODAL"
      ),
      Modal(
        { id: "my-dialog" },
        form(
          header("Header"),
          Content(),
          footer(
            Button(
              {
                variant: "outline",
                onclick: close,
              },
              "Cancel"
            ),
            Button(
              {
                variant: "solid",
                onclick: close,
              },
              "OK"
            )
          )
        )
      )
    );
  };

  return { Example };
};
