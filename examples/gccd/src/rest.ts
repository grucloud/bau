import { type Context } from "@grucloud/bau-ui/context";
import alert from "@grucloud/bau-ui/alert";

export default function (context: Context) {
  const { bau, config, window } = context;
  const { div, small, p } = bau.tags;
  const Alert = alert(context, {
    color: "danger",
  });

  const headersDefault = {
    "Content-Type": "application/json",
  };

  // Forward the signal from Bau Query to cancel superseded requests.
  type FetchOptions = { signal?: AbortSignal };

  async function doFetch(
    url: string,
    method: string,
    body?: object,
    params?: Record<string, string>,
    { signal }: FetchOptions = {},
    headers: any = headersDefault
  ) {
    const jwt = localStorage.getItem("JWT");
    if (jwt) {
      headers.Authorization = `Bearer ${jwt}`;
    }

    // No "?" without parameters
    const buildUrl = () =>
      params && Object.keys(params).length
        ? `${config.apiUrl}${url}?${new URLSearchParams(params).toString()}`
        : `${config.apiUrl}${url}`;

    let _errorAlert;
    let _error: any;
    try {
      const response = await fetch(buildUrl(), {
        method,
        body: JSON.stringify(body),
        headers,
        signal,
      });
      // response from Delete
      if (response.status == 204) {
      } else if (response.ok) {
        const json = await response.json();
        return json;
      } else if (
        [401, 403].includes(response.status) &&
        !window.location.pathname.includes("login")
      ) {
        // Created before the router: context.router when called
        context.router.navigate(
          `${config.loginPath}?nextPath=${location.pathname}`
        );
      } else if (![401, 403].includes(response.status)) {
        const errorMessage = await response.text();
        _errorAlert = () =>
          Alert(
            div(response.statusText),
            div(response.status),
            small(method, " ", response.url),
            errorMessage && p(small(errorMessage))
          );
        _error = new Error(errorMessage);
        _error.response = response;
      }
    } catch (error: any) {
      // Aborted by a newer request: no alert
      if (error.name == "AbortError") throw error;
      _error = error;
      _errorAlert = () => Alert(error.message);
    }
    if (_errorAlert) {
      document.dispatchEvent(
        new CustomEvent("alert.add", {
          detail: {
            Component: _errorAlert,
          },
        })
      );
      throw _error;
    }
  }

  return {
    get: (url: string, params = {}, options: FetchOptions = {}) =>
      doFetch(url, "GET", undefined, params, options),
    post: (url: string, data = {}) => doFetch(url, "POST", data),
    patch: (url: string, data = {}) => doFetch(url, "PATCH", data),
    put: (url: string, data = {}) => doFetch(url, "PUT", data),
    del: (url: string) => doFetch(url, "DELETE"),
  };
}
