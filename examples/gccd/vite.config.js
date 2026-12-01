import { defineConfig } from "vite";
import pkg from "./package.json";
import { mockApi } from "./mock/mockApi.js";

// `vite`: the API and its WebSocket are the backend, on port 9000.
// `vite --mode mock`: the mock of the API, see mock/mockApi.js.
export default defineConfig(({ mode }) => {
  const mock = mode == "mock";
  return {
    base: "/",
    build: { outDir: "dist" },
    plugins: mock ? [mockApi()] : [],
    server: {
      open: true,
      proxy: mock
        ? {}
        : {
            "/api/v1/": {
              target: "http://localhost:9000",
              changeOrigin: true,
            },
            "/ws": {
              target: "ws://localhost:9000",
              ws: true,
            },
          },
    },
    define: {
      __VERSION__: JSON.stringify(pkg.version),
    },
  };
});
