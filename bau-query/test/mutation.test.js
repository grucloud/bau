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
