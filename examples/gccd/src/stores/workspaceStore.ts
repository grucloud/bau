import { Context } from "@grucloud/bau-ui/context";
import useQuery, { type QueryOptions } from "../utils/useQuery";

export default function (context: Context) {
  const { rest } = context;
  const query = useQuery(context);

  return {
    getAllByUserQuery: query(
      ({ signal }: QueryOptions) => rest.get(`workspaces`, {}, { signal }),
      {
        initialState: [],
      }
    ),
    getAllByProject: query(
      ({ org_id, project_id }: any, { signal }: QueryOptions) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace`,
          {},
          { signal }
        ),
      { initialState: [] }
    ),
    createQuery: query(({ org_id, project_id }: any, data: any) =>
      rest.post(`org/${org_id}/project/${project_id}/workspace`, data)
    ),
    getByIdQuery: query(
      ({ org_id, project_id, workspace_id }: any, { signal }: QueryOptions) =>
        rest.get(
          `org/${org_id}/project/${project_id}/workspace/${workspace_id}`,
          {},
          { signal }
        )
    ),
    patchQuery: query(({ org_id, project_id, workspace_id }: any, data: any) =>
      rest.patch(`org/${org_id}/project/${project_id}/${workspace_id}`, data)
    ),
    deleteQuery: query(({ org_id, project_id, workspace_id }: any) =>
      rest.del(`org/${org_id}/project/${project_id}/workspace/${workspace_id}`)
    ),
  };
}
