import { Context } from "@grucloud/bau-ui/context";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import form from "@grucloud/bau-ui/form";
import rubicox from "rubico/x";
const { isEmpty } = rubicox;
import buttonBack from "../../components/buttonBack";
import page from "../../components/page";

import configGoogleFormContent, {
  googleFormElementToData,
} from "../../components/cloudAuthentication/configGoogleFormContent"; //googleFormElementToData,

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

  const { ConfigGoogleFormContent } = configGoogleFormContent(context);

  function GoogleEditPage({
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

    const contentState = bau.state({});
    bau.derive(() => {
      if (isEmpty(contentState.val)) {
        contentState.val = getByIdQuery.data.val?.env_vars?.GOOGLE_CREDENTIALS;
        console.log("GOOGLE_CREDENTIALS", contentState.val);
      }
    });
    const onsubmit = async (event: any) => {
      event.preventDefault();
      const { error } = await patchCloudAuthentication.run({
        org_id,
        project_id,
        workspace_id,
        cloud_authentication_id,
        data: {
          provider_type: "google",
          env_vars: {
            GOOGLE_CREDENTIALS: contentState.val,
            ...googleFormElementToData(event),
          },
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
        header(h1("Edit the Google Profile")),
        p(),
        () =>
          getByIdQuery.data.val &&
          ConfigGoogleFormContent({
            ...getByIdQuery.data.val?.env_vars,
            onConfig: (content: any) => {
              contentState.val = content;
            },
          }),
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

  return { GoogleEditPage };
}
