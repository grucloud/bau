// Whether this browser is signed in to the server: paired. Set by the root
// route before each page, read by the guards of the routes below it.
//
// A stand-in for the session of the server: a flag in localStorage, set by
// the pairing page.

import type { Context } from "@grucloud/bau-ui/context";

export type AuthStatus =
  // Opened from a guest link: nothing is checked
  "guest" | "authenticated" | "requires-auth";

const KEY = "f3code:paired";

export default function authStore(context: Context) {
  const { bau, window } = context;

  // The answer of the server, asynchronous like a fetch
  const fetchSession = async (): Promise<AuthStatus> =>
    window.localStorage.getItem(KEY) ? "authenticated" : "requires-auth";

  return {
    // Unknown until the root route has asked
    status: bau.state<AuthStatus | undefined>(undefined),
    fetchSession,
    // Paired: the app starts again at /, signed in
    pair: (base: string) => {
      window.localStorage.setItem(KEY, "1");
      window.location.replace(`${base}/`);
    },
  };
}

export type AuthStore = ReturnType<typeof authStore>;
