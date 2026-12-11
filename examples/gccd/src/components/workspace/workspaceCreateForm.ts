import { type Context } from "@grucloud/bau-ui/context";
import form from "@grucloud/bau-ui/form";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import button from "@grucloud/bau-ui/button";

import workspaceCreateContent from "./workspaceCreateContent";

export default function (context: Context) {
  const { bau, stores } = context;
  const { createWorkspace } = stores.workspace;
  const { footer } = bau.tags;
  const { Form } = form(context);
  const { Button: ButtonPrevious } = button(context, {
    variant: "outline",
    color: "primary",
  });
  const { LoadingButton } = loadingButton(context, {
    color: "primary",
    variant: "solid",
  });
  const { WorkspaceCreateContent } = workspaceCreateContent(context);

  const onsubmit =
    ({ onSubmitted, org_id, project_id }: any) =>
    async (event: any) => {
      event.preventDefault();
      console.assert(onSubmitted);
      console.log(org_id);
      console.log(project_id);
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      const { error } = await createWorkspace.run({
        org_id,
        project_id,
        data: payload,
      });
      if (error) return;
      onSubmitted({ ...payload, org_id, project_id });
    };

  function WorkspaceCreateForm({
    org_id,
    project_id,
    onSubmitted,
    previousHref,
  }: any) {
    return Form(
      { onsubmit: onsubmit({ onSubmitted, org_id, project_id }) },
      WorkspaceCreateContent({}),
      footer(
        previousHref && ButtonPrevious({ href: previousHref }, "Previous"),
        LoadingButton(
          { type: "submit", loading: createWorkspace.isPending },
          "Create Workspace"
        )
      )
    );
  }

  return { WorkspaceCreateForm };
}
