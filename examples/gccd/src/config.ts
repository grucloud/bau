const config = {
  general: {
    title: "GruCloud",
    base: "",
    loginPath: "/login",
    routeAfterLogin: "/",
    description: "",
    apiUrl: "/api/v1/",
    socialAuth: ["github", "gitlab", "google", "facebook"],
    //    socialAuth: ["github", "facebook", "google", "gitlab"],
    // The dev server proxies /ws to the backend, or answers it with the mock
    wsUrl: (window: Window) => `ws://${window.location.host}/ws`,
  },
  development: {
    env: "development",
    disableUsernamePasswordAuth: true,
    engine: "docker",
  },
  production: {
    env: "production",
    disableUsernamePasswordAuth: true,
    engine: "lambda",
    wsUrl: (window: Window) => `wss://${window.location.host}/ws`,
  },
};

// @ts-ignore
export default { ...config.general, ...config[process.env.NODE_ENV] };
