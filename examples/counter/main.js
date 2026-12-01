import Bau from "@grucloud/bau";

const bau = Bau();

const { button, span } = bau.tags;

const counter = bau.state(0);

function Counter() {
  return span(
    "❤️ ",
    counter,
    " ",
    button({ "aria-label": "Increment", onclick: () => ++counter.val }, "👍"),
    button({ "aria-label": "Decrement", onclick: () => --counter.val }, "👎")
  );
}

document.getElementById("app").replaceChildren(Counter());
