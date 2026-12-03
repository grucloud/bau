// pnpm report: the report again, from results/results.json, without running
// the benchmark
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { renderReport } from "./report.ts";
import { withVersions } from "./versions.ts";

const dir = fileURLToPath(new URL("../results/", import.meta.url));
const results = JSON.parse(await readFile(`${dir}results.json`, "utf8"));
// Results without versions: those installed now
results.frameworks = withVersions(results.frameworks);
await writeFile(`${dir}report.html`, renderReport(results));
console.log(`Report: ${dir}report.html`);
