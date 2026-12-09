import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  return {
    getAllQuery: query({
      queryKey: ["organizations", "getAll"],
      queryFn: ({ signal }) => rest.get("org", {}, { signal }),
      initialData: [],
    }),
    getByIdQuery: query({
      queryKey: ["organizations", "getById"],
      queryFn: ({ signal }, id: string) =>
        rest.get(`org/${id}`, {}, { signal }),
      initialData: {},
    }),
    createOrg: mutation({
      mutationKey: ["organizations", "create"],
      mutationFn: (data: object) => rest.post("org", data),
    }),
    deleteOrg: mutation({
      mutationKey: ["organizations", "delete"],
      mutationFn: ({ org_id }: { org_id: string }) => rest.del(`org/${org_id}`),
    }),
    patchOrg: mutation({
      mutationKey: ["organizations", "patch"],
      mutationFn: ({ id, data }: { id: string; data: object }) =>
        rest.patch(`org/${id}`, data),
    }),
  };
}
