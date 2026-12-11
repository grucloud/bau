import Bau from "@grucloud/bau";
import BauQuery from "@grucloud/bau-query";
import { expect, test, vi } from "vitest";

const makeMutation = () => BauQuery({ bau: Bau() }).mutation;

test("run forwards variables and awaits lifecycle callbacks", async () => {
  const input = { title: "Read the notes" };
  const key = ["todos", "create"];
  const meta = { operation: "add a todo" };
  const events = [];
  const saved = { id: 42, title: input.title };
  const onMutate = vi.fn(async () => {
    await Promise.resolve();
    events.push("optimistic");
  });
  const mutationFn = vi.fn(async () => {
    events.push("write");
    return saved;
  });
  const onSuccess = vi.fn(async () => {
    await Promise.resolve();
    events.push("success");
  });
  const onSettled = vi.fn(() => events.push("settled"));
  const create = makeMutation()({
    mutationKey: key,
    meta,
    mutationFn,
    onMutate,
    onSuccess,
    onSettled,
  });

  expect(create.isIdle.val).toBe(true);
  expect(mutationFn).not.toHaveBeenCalled();

  const request = create.run(input);
  expect(create.isPending.val).toBe(true);
  expect(create.variables.val).toEqual(input);
  expect(create.submittedAt.val).toBeGreaterThan(0);

  await expect(request).resolves.toEqual({ data: saved });
  const context = { mutationKey: key, meta };
  expect(events).toEqual(["optimistic", "write", "success", "settled"]);
  expect(onMutate).toHaveBeenCalledWith(input, context);
  expect(mutationFn).toHaveBeenCalledWith(input, context);
  expect(onSuccess).toHaveBeenCalledWith(saved, input, context);
  expect(onSettled).toHaveBeenCalledWith(saved, null, input, context);
  expect(create.data.val).toEqual(saved);
  expect(create.isSuccess.val).toBe(true);
  expect(create.isPending.val).toBe(false);
});

test("run returns a failed write and records the error without retrying", async () => {
  const failure = new Error("Write failed");
  const onError = vi.fn();
  const onSettled = vi.fn();
  const mutationFn = vi.fn(async () => {
    throw failure;
  });
  const create = makeMutation()({ mutationFn, onError, onSettled });
  await expect(create.run("draft")).resolves.toEqual({ error: failure });

  const context = { mutationKey: undefined, meta: undefined };
  expect(create.error.val).toBe(failure);
  expect(create.isError.val).toBe(true);
  expect(create.failureReason.val).toBe(failure);
  expect(create.failureCount.val).toBe(1);
  expect(mutationFn).toHaveBeenCalledTimes(1);
  expect(onError).toHaveBeenCalledWith(failure, "draft", context);
  expect(onSettled).toHaveBeenCalledWith(undefined, failure, "draft", context);
});

test("overlapping writes complete independently and the latest owns the view state", async () => {
  const requests = new Map();
  const onSuccess = vi.fn();
  const create = makeMutation()({
    mutationFn: (input) =>
      new Promise((resolve) => requests.set(input, resolve)),
    onSuccess,
  });

  const older = create.run("first");
  const newer = create.run("second");
  requests.get("second")("new result");
  await expect(newer).resolves.toEqual({ data: "new result" });
  requests.get("first")("old result");
  await expect(older).resolves.toEqual({ data: "old result" });
  expect(create.data.val).toBe("new result");
  expect(create.variables.val).toBe("second");
  expect(onSuccess).toHaveBeenCalledTimes(2);
});

test("reset clears the visible state without cancelling a pending write", async () => {
  let finish;
  const onSuccess = vi.fn();
  const create = makeMutation()({
    mutationFn: () =>
      new Promise((resolve) => {
        finish = resolve;
      }),
    onSuccess,
  });

  const pending = create.run();
  create.reset();
  finish("saved");
  await expect(pending).resolves.toEqual({ data: "saved" });
  expect(create.isIdle.val).toBe(true);
  expect(create.data.val).toBeUndefined();
  expect(create.variables.val).toBeUndefined();
  expect(create.submittedAt.val).toBe(0);
  expect(onSuccess).toHaveBeenCalledTimes(1);
});

test("retries only the mutation function when explicitly requested", async () => {
  const failure = new Error("Temporary failure");
  const mutationFn = vi
    .fn()
    .mockRejectedValueOnce(failure)
    .mockResolvedValueOnce(42);
  const onMutate = vi.fn();
  const onError = vi.fn();
  const retryDelay = vi.fn(() => 0);
  const create = makeMutation()({
    mutationFn,
    onMutate,
    onError,
    retry: 1,
    retryDelay,
  });

  await expect(create.run()).resolves.toEqual({ data: 42 });
  expect(onMutate).toHaveBeenCalledTimes(1);
  expect(mutationFn).toHaveBeenCalledTimes(2);
  expect(retryDelay).toHaveBeenCalledWith(0, failure);
  expect(onError).not.toHaveBeenCalled();
  expect(create.failureCount.val).toBe(0);
  expect(create.failureReason.val).toBeNull();
});

test("requires a mutation function", () => {
  const mutation = makeMutation();
  expect(() => mutation({})).toThrow(
    new TypeError("mutation requires a mutationFn")
  );
});

test("a failing onError or onSettled is logged, the write still resolves to its error", async () => {
  const failure = new Error("Rejected");
  const observerFailure = new Error("Observer failed");
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const onSettled = vi.fn();
  const create = makeMutation()({
    mutationFn: () => Promise.reject(failure),
    onError: () => {
      throw observerFailure;
    },
    onSettled,
  });

  await expect(create.run()).resolves.toEqual({ error: failure });
  expect(log).toHaveBeenCalledWith(observerFailure);
  // The next observer is still told
  expect(onSettled).toHaveBeenCalledWith(undefined, failure, undefined, {
    mutationKey: undefined,
    meta: undefined,
  });
  expect(create.error.val).toBe(failure);
  log.mockRestore();
});

test("retries after a delay doubling from one second by default", async () => {
  vi.useFakeTimers();
  try {
    const mutationFn = vi
      .fn()
      .mockRejectedValueOnce(new Error("First"))
      .mockRejectedValueOnce(new Error("Second"))
      .mockResolvedValueOnce("saved");
    const create = makeMutation()({ mutationFn, retry: 2 });

    const result = create.run();
    await vi.advanceTimersByTimeAsync(999);
    expect(mutationFn).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    // The second attempt fails at once: 2 failures, then 2 seconds
    expect(mutationFn).toHaveBeenCalledTimes(2);
    expect(create.failureCount.val).toBe(2);
    await vi.advanceTimersByTimeAsync(1999);
    expect(mutationFn).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(1);
    await expect(result).resolves.toEqual({ data: "saved" });
    expect(create.failureCount.val).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});

test("retry as a function decides each retry from the attempt and the failure", async () => {
  const temporary = new Error("Temporary");
  const final = new Error("Final");
  const mutationFn = vi
    .fn()
    .mockRejectedValueOnce(temporary)
    .mockRejectedValueOnce(final);
  const retry = vi.fn((attempt, failure) => failure === temporary);
  const create = makeMutation()({ mutationFn, retry, retryDelay: 0 });

  await expect(create.run()).resolves.toEqual({ error: final });
  expect(retry.mock.calls).toEqual([
    [0, temporary],
    [1, final],
  ]);
  expect(mutationFn).toHaveBeenCalledTimes(2);
  expect(create.failureCount.val).toBe(2);
  expect(create.failureReason.val).toBe(final);
});

test("a retry of an older write leaves the failures of the latest one", async () => {
  const rejections = [];
  const mutationFn = vi.fn((input) =>
    input === "first" && rejections.length === 0
      ? new Promise((_, reject) => rejections.push(reject))
      : Promise.resolve(`${input} saved`)
  );
  const create = makeMutation()({ mutationFn, retry: 1, retryDelay: 0 });

  const older = create.run("first");
  await expect(create.run("second")).resolves.toEqual({
    data: "second saved",
  });
  // The older write fails once, then retries: the view keeps the latest
  rejections[0](new Error("Temporary"));
  await expect(older).resolves.toEqual({ data: "first saved" });
  expect(create.failureCount.val).toBe(0);
  expect(create.failureReason.val).toBeNull();
  expect(create.data.val).toBe("second saved");
});
