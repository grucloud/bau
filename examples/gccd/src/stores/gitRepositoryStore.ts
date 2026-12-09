import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

type RepositoryWrite = {
  org_id: string;
  project_id: string;
  workspace_id: string;
  data: object;
};

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    createGitRepository: mutation({
      mutationKey: ["git-repository", "create"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        data,
      }: RepositoryWrite) =>
        rest.post(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/git_repository`,
          data
        ),
    }),
    getByIdQuery: query({
      queryKey: ["git-repository", "getById"],
      queryFn: ({ signal }, { org_id, project_id, workspace_id }: any) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}/git_repository`,
          {},
          { signal }
        ),
      initialData: {},
    }),
    patchGitRepository: mutation({
      mutationKey: ["git-repository", "patch"],
      mutationFn: ({
        org_id,
        project_id,
        workspace_id,
        data,
      }: RepositoryWrite) =>
        rest.patch(
          `org/${org_id}/project/${project_id}/workspaces/${workspace_id}/git_repository`,
          data
        ),
    }),
  };
}
