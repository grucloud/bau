import { Context } from "@grucloud/bau-ui/context";
import paper from "@grucloud/bau-ui/paper";
import buttonBack from "../../components/buttonBack";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import formDestroy from "../../components/formDestroy";
import inputDelete from "../../components/inputDelete";

export default function (context: Context) {
  const { bau, stores, router } = context;
  const { deleteProject } = stores.project;
  const { h1, header, span, section, footer } = bau.tags;

  const { Paper } = paper(context);
  const { ButtonBack } = buttonBack(context);
  const { LoadingButton } = loadingButton(context, {
    variant: "solid",
    color: "danger",
  });
  const { FormDestroy } = formDestroy(context);
  const { InputDelete } = inputDelete(context);

  function ProjectDestroyPage({ org_id, project_id }: any) {
    const onsubmit = async (event: any) => {
      event.preventDefault();
      const { error } = await deleteProject.run({ org_id, project_id });
      if (error) return;
      router.navigate(`/org/${org_id}`);
    };

    return Paper(
      FormDestroy(
        { onsubmit },
        header(h1("Remove Project")),
        section(span("Remove the project from the workspace"), InputDelete()),
        footer(
          ButtonBack(),
          LoadingButton(
            {
              type: "submit",
              loading: deleteProject.isPending,
            },
            "Remove"
          )
        )
      )
    );
  }

  return { ProjectDestroyPage };
}
