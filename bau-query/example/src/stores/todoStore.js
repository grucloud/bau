import BauQuery from "@grucloud/bau-query";

export default function todoStore(context) {
  const { query } = BauQuery(context);
  const todos = query({
    queryKey: ["todos"],
    queryFn: async ({ queryKey: [resource], signal }) => {
      const response = await context.window.fetch(
        `${import.meta.env.BASE_URL}${resource}.json`,
        { signal }
      );
      if (!response.ok) {
        throw new Error(`Could not load todos (${response.status})`);
      }
      return response.json();
    },
    initialData: [],
  });

  return { todos };
}
