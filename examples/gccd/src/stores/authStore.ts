import { Context } from "@grucloud/bau-ui/context";
import BauQuery from "@grucloud/bau-query";

export default function (context: Context) {
  const { rest, bau, config, window } = context;
  const { query, mutation } = BauQuery(context);

  const meQuery = query({
    queryKey: ["auth", "me"],
    queryFn: ({ signal }) => rest.get("me", {}, { signal }),
    initialData: {},
  });
  const logoutMutation = mutation({
    mutationKey: ["auth", "logout"],
    mutationFn: () => rest.post("auth/logout"),
  });

  const deleteAccount = mutation({
    mutationKey: ["auth", "accountDelete"],
    mutationFn: () => rest.del("me"),
  });

  const authenticated = bau.state(false);
  const userState = bau.state({});

  const redirect = () => {
    const nextPath =
      new URLSearchParams(window.location.search.slice(1)).get("nextPath") ||
      config.routeAfterLogin;
    // Created before the router: context.router when called
    context.router.navigate(nextPath);
  };

  const setResult = ({ user, token }: any) => {
    authenticated.val = true;
    userState.val = user;
    localStorage.setItem("JWT", token);
    redirect();
  };

  const reset = () => {
    authenticated.val = false;
    localStorage.removeItem("JWT");
  };

  const logout = () => {
    void logoutMutation.run().catch(() => {
      // The REST client reports the error. Sign out locally in either case.
    });
    reset();
  };

  return {
    authenticated,
    meQuery,
    deleteAccount,
    setResult,
    reset,
    logout,
    logoutMutation,
    redirectFromSocialLogin: async () => {
      try {
        await rest.get("me");
        authenticated.val = true;
        redirect();
      } catch (errors) {
        reset();
      }
    },
  };
}
