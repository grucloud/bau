import type { BauInstance, State } from "@grucloud/bau";

export type QueryKey = readonly unknown[];

export type QueryFunctionContext<Key extends QueryKey = QueryKey> = {
  queryKey: Key;
  signal: AbortSignal;
};

/** What a run resolves to: the data, the error thrown, or aborted by a newer run. */
export type QueryResult<Result> =
  | { data: Result; error?: undefined; aborted?: undefined }
  | { data?: undefined; error: Error; aborted?: undefined }
  | { data?: undefined; error?: undefined; aborted: true };

export type Query<Args extends unknown[], Result, InitialState> = {
  data: State<NonNullable<Result> | InitialState>;
  error: State<string>;
  isPending: State<boolean>;
  completed: State<boolean>;
  /** Resolves to { data }, { error } or { aborted: true }; never rejects. */
  run: (...args: Args) => Promise<QueryResult<Result>>;
};

export type QueryFactory = <
  const Key extends QueryKey,
  Result,
  Args extends unknown[] = [],
  InitialState = undefined
>(options: {
  queryKey: Key;
  queryFn: (context: QueryFunctionContext<Key>, ...args: Args) => Result;
  initialData?: InitialState;
}) => Query<Args, Awaited<Result>, InitialState>;

export type MutationKey = readonly unknown[];

export type MutationFunctionContext = {
  mutationKey?: MutationKey;
  meta?: Record<string, unknown>;
};

export type MutationStatus = "idle" | "pending" | "success" | "error";

export type MutationCallbacks<Data, Variables, Failure> = {
  onSuccess?: (
    data: Data,
    variables: Variables,
    context: MutationFunctionContext
  ) => unknown;
  onError?: (
    error: Failure,
    variables: Variables,
    context: MutationFunctionContext
  ) => unknown;
  onSettled?: (
    data: Data | undefined,
    error: Failure | null,
    variables: Variables,
    context: MutationFunctionContext
  ) => unknown;
};

export type MutationOptions<Data, Variables, Failure> = MutationCallbacks<
  Data,
  Variables,
  Failure
> & {
  mutationKey?: MutationKey;
  mutationFn: (
    variables: Variables,
    context: MutationFunctionContext
  ) => Data | PromiseLike<Data>;
  meta?: Record<string, unknown>;
  onMutate?: (
    variables: Variables,
    context: MutationFunctionContext
  ) => void | PromiseLike<void>;
  retry?:
    | boolean
    | number
    | ((failureCount: number, error: Failure) => boolean);
  retryDelay?: number | ((failureCount: number, error: Failure) => number);
};

/** What a write resolves to: the data, or the error thrown. */
export type MutationResult<Data, Failure> =
  | { data: Data; error?: undefined }
  | { data?: undefined; error: Failure };

export type Mutation<Data, Variables, Failure> = {
  /** Resolves to { data } or { error }; never rejects. */
  run: (variables: Variables) => Promise<MutationResult<Data, Failure>>;
  reset: () => void;
  status: State<MutationStatus>;
  data: State<Data | undefined>;
  error: State<Failure | null>;
  variables: State<Variables | undefined>;
  submittedAt: State<number>;
  failureCount: State<number>;
  failureReason: State<Failure | null>;
  isIdle: State<boolean>;
  isPending: State<boolean>;
  isSuccess: State<boolean>;
  isError: State<boolean>;
};

export type MutationFactory = <Data, Variables = void, Failure = Error>(
  options: MutationOptions<Data, Variables, Failure>
) => Mutation<Data, Variables, Failure>;

export default function BauQuery(context: { bau: BauInstance }): {
  query: QueryFactory;
  mutation: MutationFactory;
};
