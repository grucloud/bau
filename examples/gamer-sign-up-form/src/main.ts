import { createContext } from "@grucloud/bau-ui/context";
import signUp from "./signUp";

import "./style.css";

const context = createContext();

const { SignUp } = signUp(context);

document.getElementById("app")?.replaceChildren(SignUp());
