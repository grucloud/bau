import modal from "@grucloud/bau-ui/modal";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context, options: any = {}) => {
  const { bau } = context;
  const { form, section, main, header, footer, p, h1 } = bau.tags;

  const { Button } = button(context);

  const Content = () =>
    main(
      Array(20)
        .fill("")
        .map((_, k) => p(k + 1, ". Some text here" /*faker.lorem.paragraph()*/))
    );
  const getDialogId = (props: any) =>
    `dialog-${props.color}-${props.variant}-${options.size}`;

  // A modal for each color and variant of the grid: one modal() each
  const GridItem = (props: any) => {
    const { Modal, open, close } = modal(context, options);
    return section(
      Button({ ...props, onclick: open }, "OPEN MODAL"),
      Modal(
        { id: getDialogId(props), ...props },
        form(
          header(h1("Header")),
          Content(),
          footer(
            Button(
              { variant: "outline", color: props.color, onclick: close },
              "Cancel"
            ),
            Button(
              { variant: "solid", color: props.color, onclick: close },
              "OK"
            )
          )
        )
      )
    );
  };

  return { GridItem };
};
