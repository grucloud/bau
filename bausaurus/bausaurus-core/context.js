import Bau from "@grucloud/bau/bau.js";
import BauCss from "@grucloud/bau-css/bau-css.js";
import { identity } from "riocuru";

const createContext = ({ window, config }) => ({
  bau: Bau({ window }),
  ...BauCss({ window }),
  window,
  config,
  tr: identity,
});

export default createContext;
