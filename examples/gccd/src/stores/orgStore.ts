import { Context } from "@grucloud/bau-ui/context";
import useQuery, { type QueryOptions } from "../utils/useQuery";

export default function (context: Context) {
  const { rest } = context;
  const query = useQuery(context);

  return {
    getAllQuery: query(
      ({ signal }: QueryOptions) => rest.get("org", {}, { signal }),
      { initialState: [] }
    ),
    getByIdQuery: query((id: string, { signal }: QueryOptions) =>
      rest.get(`org/${id}`, {}, { signal })
    ),
    createQuery: query((data: any) => rest.post("org", data)),
    deleteQuery: query(({ org_id }: any) => rest.del(`org/${org_id}`)),
    patchQuery: query((id: string, data: any) => rest.patch(`org/${id}`, data)),
  };
}
