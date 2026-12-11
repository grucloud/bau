import Bau from "@grucloud/bau";
import BauQuery from "@grucloud/bau-query";
import { expect, test, vi } from "vitest";

const makeQuery = () => BauQuery({ bau: Bau() }).query;

test("requires a query key array and a query function", () => {
  const { query } = BauQuery({ bau: Bau() });
  expect(() => query(() => 42)).toThrow(TypeError);
  expect(() => query({ queryKey: "todo", queryFn: () => 42 })).toThrow(
    TypeError
  );
  expect(() => query({ queryKey: ["todo"] })).toThrow(TypeError);
});

test("runs a query function with the declared key and abort signal", async () => {
  const queryKey = ["todo", 42];
  const queryFn = vi.fn(({ queryKey: [, id] }) => ({ id }));
  const { data, run } = makeQuery()({ queryKey, queryFn, initialData: null });

  expect(queryFn).not.toHaveBeenCalled();
  expect(data.val).toBeNull();
  await expect(run()).resolves.toEqual({ data: { id: 42 } });
  expect(queryFn).toHaveBeenCalledWith({
    queryKey,
    signal: expect.any(AbortSignal),
  });
  expect(data.val).toEqual({ id: 42 });
});

test("cancels the previous run of a keyed query", async () => {
  let previousSignal;
  const queryFn = vi
    .fn()
    .mockImplementationOnce(({ signal }) => {
      previousSignal = signal;
      return new Promise((resolve) =>
        signal.addEventListener("abort", () => resolve("old"), { once: true })
      );
    })
    .mockResolvedValueOnce("latest");
  const { data, run } = makeQuery()({ queryKey: ["todos"], queryFn });

  expect(data.val).toBeUndefined();
  const previous = run();
  await expect(run()).resolves.toEqual({ data: "latest" });
  await expect(previous).resolves.toEqual({ aborted: true });
  expect(previousSignal.aborted).toBe(true);
  expect(data.val).toBe("latest");
});

test("starts explicitly and exposes the result through Bau states", async () => {
  const query = makeQuery();
  const queryFn = vi.fn(async ({ signal }, id) => ({
    id,
    aborted: signal.aborted,
  }));
  const { data, error, isPending, completed, run } = query({
    queryKey: ["todo"],
    queryFn,
    initialData: null,
  });

  expect(queryFn).not.toHaveBeenCalled();
  expect(data.val).toBeNull();
  expect(isPending.val).toBe(false);
  expect(completed.val).toBe(false);

  const request = run(42);
  expect(isPending.val).toBe(true);
  const result = { id: 42, aborted: false };
  await expect(request).resolves.toEqual({ data: result });
  expect(data.val).toEqual(result);
  expect(error.val).toBe("");
  expect(isPending.val).toBe(false);
  expect(completed.val).toBe(true);
});

test("starts from the configured value again after a nullish result", async () => {
  const queryFn = vi.fn().mockResolvedValueOnce(7).mockResolvedValueOnce(null);
  const { data, run } = makeQuery()({
    queryKey: ["count"],
    queryFn,
    initialData: 0,
  });

  expect(data.val).toBe(0);
  await run();
  expect(data.val).toBe(7);
  await expect(run()).resolves.toEqual({ data: null });
  expect(data.val).toBe(0);
});

test("returns and records a failure, and clears it on retry", async () => {
  const failure = new Error("Request failed");
  const queryFn = vi
    .fn()
    .mockRejectedValueOnce(failure)
    .mockResolvedValueOnce(0);
  const { data, error, isPending, completed, run } = makeQuery()({
    queryKey: ["count"],
    queryFn,
  });

  await expect(run()).resolves.toEqual({ error: failure });
  expect(error.val).toBe("Request failed");
  expect(isPending.val).toBe(false);
  expect(completed.val).toBe(true);

  const retry = run();
  expect(error.val).toBe("");
  expect(completed.val).toBe(false);
  await retry;
  expect(data.val).toBe(0);
});

test("records a failure that is not an Error as its text", async () => {
  const { error, run } = makeQuery()({
    queryKey: ["count"],
    queryFn: () => Promise.reject("Offline"),
  });

  await expect(run()).resolves.toEqual({ error: "Offline" });
  expect(error.val).toBe("Offline");
});

test.each(["resolve", "reject"])(
  "ignores a superseded request that tries to %s",
  async (finish) => {
    const requests = [];
    const query = makeQuery();
    const first = query({
      queryKey: ["first"],
      queryFn: ({ signal }) =>
        new Promise((resolve, reject) =>
          requests.push({ signal, resolve, reject })
        ),
    });
    const other = query({
      queryKey: ["other"],
      queryFn: ({ signal }) =>
        new Promise((resolve) => requests.push({ signal, resolve })),
    });

    const older = first.run();
    const independent = other.run();
    const latest = first.run();
    expect(requests[0].signal.aborted).toBe(true);
    expect(requests[1].signal.aborted).toBe(false);

    requests[0][finish]("stale");
    await expect(older).resolves.toEqual({ aborted: true });
    expect(first.data.val).toBeUndefined();
    expect(first.error.val).toBe("");
    expect(first.isPending.val).toBe(true);
    expect(first.completed.val).toBe(false);

    requests[2].resolve("latest");
    requests[1].resolve("independent");
    await Promise.all([latest, independent]);
    expect(first.data.val).toBe("latest");
    expect(other.data.val).toBe("independent");
  }
);

test("keeps a run started by an abort listener", async () => {
  let latest;
  const queryFn = vi.fn(({ signal }, name) => {
    if (name !== "first") return name;
    return new Promise((resolve) => {
      signal.addEventListener("abort", () => {
        latest = query.run("from abort listener");
        resolve("first");
      });
    });
  });
  const query = makeQuery()({ queryKey: ["name"], queryFn });

  const first = query.run("first");
  await expect(query.run("superseded")).resolves.toEqual({ aborted: true });
  await expect(latest).resolves.toEqual({ data: "from abort listener" });
  await expect(first).resolves.toEqual({ aborted: true });
  expect(queryFn).toHaveBeenCalledTimes(2);
  expect(query.data.val).toBe("from abort listener");
});
