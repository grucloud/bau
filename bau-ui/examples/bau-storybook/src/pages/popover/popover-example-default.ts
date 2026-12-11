import popover from "@grucloud/bau-ui/popover";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div, h1, p } = bau.tags;

  const { Button } = button(context, { variant: "outline", color: "success" });
  // The popover, and its control: open() shows it under its trigger, close() closes it
  const { Popover, open, close } = popover(context);

  const Content = () => div({}, h1("My content"), p("My Content"));

  const Example = () => {
    const triggerEl = Button(
      { onclick: () => (popoverEl.open ? close() : open()) },
      "Click"
    );
    const popoverEl = Popover({
      id: "my-popover-left",
      triggerEl,
      contentEl: Content(),
    });
    return section(div(triggerEl, popoverEl));
  };

  return { Example };
};
