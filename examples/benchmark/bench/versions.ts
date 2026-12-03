import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { frameworks as all } from "../frameworks.js";
import type { Framework } from "./stats.ts";

const root = fileURLToPath(new URL("../", import.meta.url));

// The version installed of a package, else undefined
const installed = (name: string) => {
  try {
    return JSON.parse(readFileSync(`${root}node_modules/${name}/package.json`, "utf8"))
      .version as string;
  } catch {
    return undefined;
  }
};

// The frameworks with the version of their package, installed now: when
// they run, or for results without versions
export const withVersions = (frameworks: Framework[]) =>
  frameworks.map((framework) => {
    if (framework.version) return framework;
    const pkg = framework.package ?? all.find((f) => f.name === framework.name)?.package;
    const version = pkg && installed(pkg);
    return version ? { ...framework, version } : framework;
  });
