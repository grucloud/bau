import createContext from "@grucloud/bausaurus-core/context.js";

export default () =>
  createContext({ window, config: { base: "/bau/bausaurus/" } });
