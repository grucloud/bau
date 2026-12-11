import { Context } from "@grucloud/bau-ui/context";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import form from "@grucloud/bau-ui/form";

import buttonBack from "../../components/buttonBack";
import page from "../../components/page";

import configAzureFormContent, {
  azureFormElementToData,
} from "../../components/cloudAuthentication/configAzureFormContent";

export default function (context: Context) {
  const { bau, stores, router } = context;
  const { getByIdQuery, patchCloudAuthentication } = stores.cloudAuthentication;
  const { h1, p, header, footer } = bau.tags;
  const { ButtonBack } = buttonBack(context);
  const { LoadingButton } = loadingButton(context, {
    color: "primary",
    variant: "solid",
  });
  const { Page } = page(context);
  const { Form } = form(context);

  const { ConfigAzureFormContent } = configAzureFormContent(context);

  function AzureEditPage({
    org_id,
    project_id,
    workspace_id,
    cloud_authentication_id,
  }: any) {
    getByIdQuery.run({
      org_id,
      project_id,
      workspace_id,
      cloud_authentication_id,
    });
    const onsubmit = async (event: any) => {
      event.preventDefault();

      const { error } = await patchCloudAuthentication.run({
        org_id,
        project_id,
        workspace_id,
        cloud_authentication_id,
        data: {
          provider_type: "azure",
          env_vars: azureFormElementToData(event),
        },
      });

      if (error) return;

      router.navigate(
        `/org/${org_id}/projects/${project_id}/workspaces/${workspace_id}`
      );
    };

    return Page(
      Form(
        { onsubmit },
        header(h1("Edit the Azure Profile")),
        p(),
        () =>
          getByIdQuery.data.val &&
          ConfigAzureFormContent(getByIdQuery.data.val.env_vars),
        footer(
          LoadingButton(
            {
              type: "submit",
              loading: patchCloudAuthentication.isPending,
            },
            "Save"
          ),
          ButtonBack()
        )
      )
    );
  }

  return { AzureEditPage };
}
