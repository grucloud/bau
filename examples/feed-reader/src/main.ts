import { createContext } from "@grucloud/bau-ui/context";
import { createApp } from "./app";
import createLanding from "./ui/landing";
import createShell from "./ui/shell";

import "./tokens.css";
import "./style.css";

const context = createContext();
const app = createApp(context);
const { bau } = context;

const Landing = createLanding(app);
const Shell = createShell(app);

// The app is rebuilt only when going from the landing page to the app
const onLanding = bau.derive(() => app.router.route.val.name == "landing");

document.getElementById("app")?.replaceChildren(
  bau.tags.div(() => (onLanding.val ? Landing() : Shell())),
);

// Save before leaving
window.addEventListener("pagehide", () => app.store.saveNow());
