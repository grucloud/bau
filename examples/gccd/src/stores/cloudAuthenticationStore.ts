import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

type WorkspacePath = {
  org_id: string;
  project_id: string;
  workspace_id: string;
};
type CloudAuthenticationPath = WorkspacePath & {
  cloud_authentication_id: string;
};

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    getAllByWorkspaceQuery: query({
      queryKey: ["cloud-authentication", "getAllByWorkspace"],
      queryFn: ({ signal }, { org_id, project_id, workspace_id }: any) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/cloud_authentication`,
          {},
          { signal }
        ),
      initialData: [],
    }),
    createCloudAuthentication: mutation({
      mutationKey: ["cloud-authentication", "create"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        data,
      }: WorkspacePath & { data: object }) =>
        rest.post(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/cloud_authentication`,
          data
        ),
    }),
    getByIdQuery: query({
      queryKey: ["cloud-authentication", "getById"],
      queryFn: (
        { signal },
        { org_id, project_id, workspace_id, cloud_authentication_id }: any
      ) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/cloud_authentication/${cloud_authentication_id}`,
          {},
          { signal }
        ),
      initialData: {},
    }),
    patchCloudAuthentication: mutation({
      mutationKey: ["cloud-authentication", "patch"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        cloud_authentication_id,
        data,
      }: CloudAuthenticationPath & { data: object }) =>
        rest.patch(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/cloud_authentication/${cloud_authentication_id}`,
          data
        ),
    }),
    deleteCloudAuthentication: mutation({
      mutationKey: ["cloud-authentication", "delete"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        cloud_authentication_id,
      }: CloudAuthenticationPath) =>
        rest.del(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/cloud_authentication/${cloud_authentication_id}`
        ),
    }),
  };
}
