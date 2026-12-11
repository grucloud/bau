import { Context } from "@grucloud/bau-ui/context";
import paper from "@grucloud/bau-ui/paper";
import buttonBack from "../../components/buttonBack";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import formDestroy from "../../components/formDestroy";
import inputDelete from "../../components/inputDelete";

export default function (context: Context) {
  const { bau, stores, router } = context;
  const { h1, header, span, section, footer } = bau.tags;

  const { FormDestroy } = formDestroy(context);
  const { Paper } = paper(context);
  const { ButtonBack } = buttonBack(context);
  const { LoadingButton } = loadingButton(context, {
    variant: "solid",
    color: "danger",
  });
  const { InputDelete } = inputDelete(context);

  function CloudDestroyPage({
    org_id,
    project_id,
    workspace_id,
    cloud_authentication_id,
  }: any) {
    const { deleteCloudAuthentication } = stores.cloudAuthentication;

    const onsubmit = async (event: any) => {
      event.preventDefault();
      const { error } = await deleteCloudAuthentication.run({
        org_id,
        project_id,
        workspace_id,
        cloud_authentication_id,
      });
      if (error) return;
      router.navigate(
        `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}`
      );
    };

    return Paper(
      FormDestroy(
        { onsubmit },
        header(h1("Remove Cloud Authentication")),
        section(
          span("Remove the cloud authentication from the workspace."),
          InputDelete()
        ),
        footer(
          ButtonBack(),
          LoadingButton(
            {
              type: "submit",
              loading: deleteCloudAuthentication.isPending,
            },
            "Remove"
          )
        )
      )
    );
  }

  return { CloudDestroyPage };
}
