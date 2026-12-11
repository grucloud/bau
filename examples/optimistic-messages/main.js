import Bau from "@grucloud/bau";
import thread from "./thread";

const context = { bau: Bau() };
const { Thread } = thread(context);

document.getElementById("app").replaceChildren(Thread());
