import Bau from "@grucloud/bau";
import app from "./ui/app.js";

const context = { bau: Bau(), window };
const { App } = app(context);

document.getElementById("app").replaceChildren(App());
