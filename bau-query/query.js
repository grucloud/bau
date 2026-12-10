export default function createQuery({ bau }) {
  return function query({ queryKey, queryFn, initialData }) {
    if (!Array.isArray(queryKey) || typeof queryFn !== "function") {
      throw new TypeError("query requires an array queryKey and a queryFn");
    }

    const data = bau.state(initialData);
    const error = bau.state("");
    const isPending = bau.state(false);
    const completed = bau.state(false);
    let controller;
    const aborted = { aborted: true };

    // Resolves to { data }, { error } or { aborted: true }; never rejects.
    const run = async (...args) => {
      const previous = controller;
      const current = new AbortController();
      controller = current;
      previous?.abort();
      // An abort listener can start another run synchronously.
      if (current.signal.aborted) return aborted;

      try {
        error.val = "";
        isPending.val = true;
        completed.val = false;

        const result = await queryFn(
          { queryKey, signal: current.signal },
          ...args
        );
        if (current.signal.aborted) return aborted;

        data.val = result ?? initialData;
        completed.val = true;
        return { data: result };
      } catch (exception) {
        if (current.signal.aborted) return aborted;

        error.val = String(exception?.message ?? exception);
        completed.val = true;
        return { error: exception };
      } finally {
        if (controller === current) {
          controller = undefined;
          isPending.val = false;
        }
      }
    };

    return { data, error, isPending, completed, run };
  };
}
