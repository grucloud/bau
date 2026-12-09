import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

type ProjectPath = { org_id: string; project_id: string };
type WorkspacePath = ProjectPath & { workspace_id: string };

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    getAllByUserQuery: query({
      queryKey: ["workspaces", "getAllByUser"],
      queryFn: ({ signal }) => rest.get(`workspaces`, {}, { signal }),
      initialData: [],
    }),
    getAllByProject: query({
      queryKey: ["workspaces", "getAllByProject"],
      queryFn: ({ signal }, { org_id, project_id }: any) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace`,
          {},
          { signal }
        ),
      initialData: [],
    }),
    createWorkspace: mutation({
      mutationKey: ["workspaces", "create"],
      mutationFn: ({
        org_id,
        project_id,
        data,
      }: ProjectPath & { data: object }) =>
        rest.post(`org/${org_id}/project/${project_id}/workspace`, data),
    }),
    getByIdQuery: query({
      queryKey: ["workspaces", "getById"],
      queryFn: ({ signal }, { org_id, project_id, workspace_id }: any) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}`,
          {},
          { signal }
        ),
      initialData: {},
    }),
    patchWorkspace: mutation({
      mutationKey: ["workspaces", "patch"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        data,
      }: WorkspacePath & { data: object }) =>
        rest.patch(`org/${org_id}/project/${project_id}/${workspace_id}`, data),
    }),
    deleteWorkspace: mutation({
      mutationKey: ["workspaces", "delete"],
      mutationFn: ({ org_id, project_id, workspace_id }: WorkspacePath) =>
        rest.del(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}`
        ),
    }),
  };
}
