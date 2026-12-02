import { Context } from "@grucloud/bau-ui/context";
import useQuery, { type QueryOptions } from "../utils/useQuery";

export default function (context: Context) {
  const { rest } = context;
  const query = useQuery(context);

  return {
    getAllByUserQuery: query(
      ({ signal }: QueryOptions) => rest.get(`projects`, {}, { signal }),
      { initialState: [] }
    ),
    getAllByOrgQuery: query(
      ({ org_id }: any, { signal }: QueryOptions) =>
        rest.get(`org/${org_id}/project`, {}, { signal }),
      { initialState: [] }
    ),
    getByIdQuery: query(
      ({ org_id, project_id }: any, { signal }: QueryOptions) =>
        rest.get(`org/${org_id}/project/${project_id}`, {}, { signal })
    ),
    createQuery: query(({ org_id }: any, data: any) =>
      rest.post(`org/${org_id}/project`, data)
    ),
    patchQuery: query(({ org_id, project_id }: any, data: any) =>
      rest.patch(`org/${org_id}/project/${project_id}`, data)
    ),
    deleteQuery: query(({ org_id, project_id }: any) =>
      rest.del(`org/${org_id}/project/${project_id}`)
    ),
  };
}
