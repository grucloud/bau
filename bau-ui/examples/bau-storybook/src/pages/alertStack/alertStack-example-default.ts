import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import alert from "@grucloud/bau-ui/alert";
import alertStack from "@grucloud/bau-ui/alertStack";

export default (context: Context) => {
  const { tr, bau } = context;
  const { section } = bau.tags;

  // The stack, and add() to show an alert in it
  const { AlertStack, add } = alertStack(context, {
    deleteAfterDuration: 20e3,
  });
  const { Button } = button(context);
  const { Alert } = alert(context);

  const Example = () => {
    return section(
      AlertStack(),
      Button(
        {
          color: "success",
          variant: "outline",
          onclick: () =>
            add({
              // onRemove: a Close button, for the keyboard
              Component: ({ onRemove }) =>
                Alert(
                  { color: "success", onRemove },
                  tr("Infrastructure Created")
                ),
            }),
        },
        "Success Alert"
      )
    );
  };

  return { Example };
};
