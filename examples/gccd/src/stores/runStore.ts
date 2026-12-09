import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

type WorkspacePath = {
  org_id: string;
  project_id: string;
  workspace_id: string;
};
type RunPath = WorkspacePath & { run_id: string };

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    getAllByUserQuery: query({
      queryKey: ["runs", "getAllByUser"],
      queryFn: ({ signal }) => rest.get(`runs`, {}, { signal }),
      initialData: [],
    }),
    getAllByWorkspaceQuery: query({
      queryKey: ["runs", "getAllByWorkspace"],
      queryFn: ({ signal }, { org_id, project_id, workspace_id }: any) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/run`,
          {},
          { signal }
        ),
      initialData: [],
    }),
    createRun: mutation({
      mutationKey: ["runs", "create"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        data,
      }: WorkspacePath & { data: object }) =>
        rest.post(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/run`,
          data
        ),
    }),
    getByIdQuery: query({
      queryKey: ["runs", "getById"],
      queryFn: (
        { signal },
        { org_id, project_id, workspace_id, run_id }: any
      ) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/run/${run_id}`,
          {},
          { signal }
        ),
      initialData: {},
    }),
    patchRun: mutation({
      mutationKey: ["runs", "patch"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        run_id,
        data,
      }: RunPath & { data: object }) =>
        rest.patch(
          `org/${org_id}/project/${project_id}/workspaces/${workspace_id}/run/${run_id}`,
          data
        ),
    }),
    deleteRun: mutation({
      mutationKey: ["runs", "delete"],
      mutationFn: ({ org_id, project_id, workspace_id, run_id }: RunPath) =>
        rest.del(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/run/${run_id}`
        ),
    }),
  };
}
