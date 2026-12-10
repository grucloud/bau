import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

export default function (context: Context) {
  const { rest } = context;
  const { query, mutation } = BauQuery(context);

  const getAllQuery = query({
    queryKey: ["infra", "getAll"],
    queryFn: ({ signal }) => rest.get("infra", {}, { signal }),
  });
  const createInfra = mutation({
    mutationKey: ["infra", "create"],
    mutationFn: (data: object) => rest.post("infra", data),
  });
  const getByIdQuery = query({
    queryKey: ["infra", "getById"],
    queryFn: ({ signal }, id: string) =>
      rest.get(`infra/${id}`, {}, { signal }),
  });
  const deleteInfra = mutation({
    mutationKey: ["infra", "destroy"],
    mutationFn: (id: string) => rest.del(`infra/${id}`),
  });
  const patchInfra = mutation({
    mutationKey: ["infra", "patch"],
    mutationFn: ({ id, data }: { id: string; data: object }) =>
      rest.patch(`infra/${id}`, data),
  });

  const scanInfra = mutation({
    mutationKey: ["infra", "scan"],
    mutationFn: ({ id }: { id: string }) =>
      rest.post(`cloudDiagram/`, { infra_id: id }),
  });

  const infraStore = {
    getAll: async () => {
      const { data: response } = await getAllQuery.run();
      return response;
      // if (!response.length) {
      //   window.history.pushState("", "", "/infra/create");
      // }
    },
    getAllQuery,
    createInfra,
    getByIdQuery,
    deleteInfra,
    patchInfra,
    scanInfra,
  };

  return infraStore;
}
