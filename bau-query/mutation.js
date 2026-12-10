// Observer errors are reported separately from the outcome of the write.
const notify = async (callback, ...args) => {
  try {
    await callback?.(...args);
  } catch (error) {
    console.error(error);
  }
};

export default function createMutation({ bau }) {
  return function mutation({
    mutationFn,
    mutationKey,
    meta,
    onMutate,
    onSuccess,
    onError,
    onSettled,
    retry = false,
    retryDelay = (attempt) => Math.min(1000 * 2 ** attempt, 30000),
  }) {
    if (typeof mutationFn !== "function") {
      throw new TypeError("mutation requires a mutationFn");
    }

    const mutationContext = { mutationKey, meta };
    const status = bau.state("idle");
    const data = bau.state();
    const error = bau.state(null);
    const variables = bau.state();
    const submittedAt = bau.state(0);
    const failureCount = bau.state(0);
    const failureReason = bau.state(null);
    let latest = 0;

    const clearResult = () => {
      data.val = undefined;
      error.val = null;
      failureCount.val = 0;
      failureReason.val = null;
    };

    const reset = () => {
      latest++;
      clearResult();
      variables.val = undefined;
      submittedAt.val = 0;
      status.val = "idle";
    };

    const execute = async (input, id) => {
      for (let attempt = 0; ; attempt++) {
        try {
          return await mutationFn(input, mutationContext);
        } catch (failure) {
          const canRetry =
            typeof retry === "function"
              ? retry(attempt, failure)
              : retry === true || attempt < retry;
          if (!canRetry) throw failure;

          if (id === latest) {
            failureCount.val = attempt + 1;
            failureReason.val = failure;
          }

          const delay =
            typeof retryDelay === "function"
              ? retryDelay(attempt, failure)
              : retryDelay;
          if (delay > 0)
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    };

    // Resolves to { data } or { error }; never rejects.
    const run = async (input) => {
      const id = ++latest;
      clearResult();
      variables.val = input;
      submittedAt.val = Date.now();
      status.val = "pending";

      let result;
      let failure = null;
      let succeeded = false;
      try {
        if (onMutate) await onMutate(input, mutationContext);
        result = await execute(input, id);
        await onSuccess?.(result, input, mutationContext);
        await onSettled?.(result, null, input, mutationContext);
        succeeded = true;
      } catch (exception) {
        failure = exception;
        await notify(onError, failure, input, mutationContext);
        await notify(onSettled, undefined, failure, input, mutationContext);
      }

      // Each write runs to completion. Only the latest call owns the view state.
      if (id === latest) {
        if (succeeded) {
          data.val = result;
          failureCount.val = 0;
          failureReason.val = null;
          status.val = "success";
        } else {
          error.val = failure;
          failureCount.val++;
          failureReason.val = failure;
          status.val = "error";
        }
      }

      return succeeded ? { data: result } : { error: failure };
    };

    return {
      run,
      reset,
      status,
      data,
      error,
      variables,
      submittedAt,
      failureCount,
      failureReason,
      isIdle: bau.derive(() => status.val === "idle"),
      isPending: bau.derive(() => status.val === "pending"),
      isSuccess: bau.derive(() => status.val === "success"),
      isError: bau.derive(() => status.val === "error"),
    };
  };
}
