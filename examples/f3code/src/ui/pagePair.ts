// Pairing: this browser signs in to the server.

import type { AppContext } from "../context";

export default function pagePair(context: AppContext) {
  const { bau, config, stores } = context;
  const { section, h1, p, button } = bau.tags;

  function PagePair() {
    return section(
      h1("Pair"),
      p("Pair this browser with your T3 Code server."),
      button(
        { type: "button", onclick: () => stores.auth.pair(config.base) },
        "Pair"
      )
    );
  }

  return { PagePair };
}
