// After `playwright test` passed on all the frameworks: their fingerprints,
// so that the next runs skip those unchanged
import { frameworks } from "../frameworks.js";
import { saveVerified } from "./verified.ts";

saveVerified(frameworks);
console.log(`e2e/verified.json: ${frameworks.length} frameworks verified`);
