import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    getAllByUserQuery: query({
      queryKey: ["projects"],
      queryFn: ({ signal }) => rest.get(`projects`, {}, { signal }),
      initialData: [],
    }),
    getAllByOrgQuery: query({
      queryKey: ["projects", "getAllByOrg"],
      queryFn: ({ signal }, { org_id }: any) =>
        rest.get(`org/${org_id}/project`, {}, { signal }),
      initialData: [],
    }),
    getByIdQuery: query({
      queryKey: ["projects", "getById"],
      queryFn: ({ signal }, { org_id, project_id }: any) =>
        rest.get(`org/${org_id}/project/${project_id}`, {}, { signal }),
      initialData: {},
    }),
    createProject: mutation({
      mutationKey: ["projects", "create"],
      mutationFn: ({ org_id, data }: { org_id: string; data: object }) =>
        rest.post(`org/${org_id}/project`, data),
    }),
    patchProject: mutation({
      mutationKey: ["projects", "patch"],
      mutationFn: ({
        org_id,
        project_id,
        data,
      }: {
        org_id: string;
        project_id: string;
        data: object;
      }) => rest.patch(`org/${org_id}/project/${project_id}`, data),
    }),
    deleteProject: mutation({
      mutationKey: ["projects", "delete"],
      mutationFn: ({
        org_id,
        project_id,
      }: {
        org_id: string;
        project_id: string;
      }) => rest.del(`org/${org_id}/project/${project_id}`),
    }),
  };
}
