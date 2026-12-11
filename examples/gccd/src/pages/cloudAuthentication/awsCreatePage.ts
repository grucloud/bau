import { Context } from "@grucloud/bau-ui/context";
import loadingButton from "@grucloud/bau-ui/loadingButton";

import form from "@grucloud/bau-ui/form";
import buttonBack from "../../components/buttonBack";
import page from "../../components/page";

import configAwsFormContent, {
  awsFormElementToData,
} from "../../components/cloudAuthentication/configAwsFormContent";

export default function (context: Context) {
  const { bau, stores } = context;
  const { createCloudAuthentication } = stores.cloudAuthentication;
  const { h1, header, footer } = bau.tags;
  const { ButtonBack } = buttonBack(context);
  const { LoadingButton } = loadingButton(context, {
    color: "primary",
    variant: "solid",
  });
  const { Page } = page(context);
  const { Form } = form(context);

  const { ConfigAwsFormContent } = configAwsFormContent(context);

  function AwsCreatePage({
    org_id,
    project_id,
    workspace_id,
    onSubmitted,
  }: any) {
    const onsubmit = async (event: any) => {
      event.preventDefault();

      const { error } = await createCloudAuthentication.run({
        org_id,
        project_id,
        workspace_id,
        data: {
          provider_type: "aws",
          env_vars: awsFormElementToData(event),
        },
      });

      if (error) return;
      onSubmitted({ org_id, project_id, workspace_id });
    };

    return Page(
      Form(
        { onsubmit },
        header(h1("Create a new AWS Configuration")),
        ConfigAwsFormContent({}),
        footer(
          LoadingButton(
            {
              type: "submit",
              loading: createCloudAuthentication.isPending,
            },
            "Create"
          ),
          ButtonBack()
        )
      )
    );
  }

  return { AwsCreatePage };
}
