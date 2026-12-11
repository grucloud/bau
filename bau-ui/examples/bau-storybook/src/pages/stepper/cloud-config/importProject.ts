import button from "@grucloud/bau-ui/button";
import form from "@grucloud/bau-ui/form";
import list from "@grucloud/bau-ui/list";
import modal from "@grucloud/bau-ui/modal";

import { Context } from "@grucloud/bau-ui/context";
import buttonsFooter from "./buttonsFooter";
import buttonPrevious from "./buttonPrevious";
import { PROJECTS } from "./projectList";

const projectItem = (context: Context) => {
  const { bau, css } = context;
  const { li, strong, span } = bau.tags;
  function ImportTypeItem({ project, onclickItem }: any) {
    return li(
      {
        onclick: onclickItem(project),
        class: css`
          flex-direction: column;
          align-items: flex-start;
        `,
      },
      strong(project.title),
      span(project.description)
    );
  }

  return { ImportTypeItem };
};

const importTypeItem = (context: Context) => {
  const { bau, css } = context;
  const { strong, small } = bau.tags;
  const { Button } = button(context);

  function ImportTypeItem({ item, onclickItem }: any) {
    return Button(
      {
        onclick: onclickItem(item),
        class: css`
          &.button {
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            padding: 1rem;
          }
        `,
      },
      strong(item.title),
      small(item.description)
    );
  }

  return { ImportTypeItem };
};

export default (context: Context) => {
  const { bau } = context;
  const { section, h1, header, p, footer } = bau.tags;

  const { Button } = button(context);
  const { Form } = form(context);
  const { ButtonPrevious } = buttonPrevious(context);
  const { ButtonsFooter } = buttonsFooter(context);
  const { ImportTypeItem } = importTypeItem(context);
  const { ImportTypeItem: ProjectItem } = projectItem(context);

  const { List } = list(context);
  const { Modal, open, close } = modal(context);

  function ImportProject({
    providerName,
    onclickPrevious,
    onclickImportExistingInfra,
    onclickImportFromTemplate,
  }: any) {
    const modalEl = Modal(
      { id: "my-dialog" },
      Form(
        header("Infrastructure from template"),
        p("Select an infrastructure template from the list below."),
        section(
          List(
            // @ts-ignore
            PROJECTS[providerName] && // @ts-ignore
              PROJECTS[providerName].map((project: any) =>
                ProjectItem({
                  project,
                  onclickItem: (project: any) => () => {
                    close();
                    onclickImportFromTemplate(project);
                  },
                })
              )
          )
        ),
        footer(
          Button(
            {
              variant: "outline",
              //color,
              onclick: close,
            },
            "Cancel"
          )
        )
      )
    );

    return Form(
      {
        name: "form-import-project",
        "data-form-import-project": true,
      },
      header(h1("Import Project"), p("")),
      section(
        ImportTypeItem({
          "data-selection-project-import-existing": true,
          item: {
            title: "Import an existing infrastructure",
            description:
              "Choose this option to visualize an existing infrastructure.",
          },
          onclickItem: () => () => {
            onclickImportExistingInfra();
          },
        }),
        ImportTypeItem({
          "data-selection-project-new-from-template": true,
          item: {
            title: "Create new infrastructure from a template",
            description:
              "This option lets you create an infrastructure from a selection of ready made template.",
          },
          onclickItem: () => open,
        })
      ),
      modalEl,
      ButtonsFooter(ButtonPrevious({ onclick: onclickPrevious }))
    );
  }

  return { ImportProject };
};
