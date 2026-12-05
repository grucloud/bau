import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The implementations of the other frameworks change rarely: once their
// tests passed, they run again only when what they depend on changed. The
// fingerprint of each, saved in verified.json by `pnpm test:e2e:all`.

const root = fileURLToPath(new URL("..", import.meta.url));
const verifiedPath = join(root, "e2e/verified.json");

type Framework = { name: string; package?: string };

// The files of a folder, in a stable order
const filesOf = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) =>
      entry.isDirectory()
        ? entry.name == "node_modules"
          ? []
          : filesOf(join(dir, entry.name))
        : [join(dir, entry.name)]
    );

// What the tests of a framework depend on: its implementation, the common
// data, the tests, the build, and the version of the framework installed
export const fingerprint = ({ name, package: pkg }: Framework) => {
  const hash = createHash("sha256");
  for (const file of [
    ...filesOf(join(root, "frameworks", name)),
    ...filesOf(join(root, "frameworks/common")),
    join(root, "e2e/benchmark.spec.ts"),
    join(root, "e2e/fixtures.ts"),
    join(root, "vite.config.js"),
  ])
    hash.update(file.slice(root.length)).update(readFileSync(file));
  const { devDependencies } = JSON.parse(
    readFileSync(join(root, "package.json"), "utf8")
  );
  // Not the packages of this repository: their version changes with each
  // release
  hash.update(
    JSON.stringify(
      Object.entries(devDependencies).filter(
        ([name]) => !name.startsWith("@grucloud/")
      )
    )
  );
  if (pkg) {
    const { version } = JSON.parse(
      readFileSync(join(root, "node_modules", pkg, "package.json"), "utf8")
    );
    hash.update(`${pkg}@${version}`);
  }
  return hash.digest("hex");
};

export const readVerified = (): Record<string, string> =>
  existsSync(verifiedPath)
    ? JSON.parse(readFileSync(verifiedPath, "utf8"))
    : {};

export const saveVerified = (frameworks: Framework[]) =>
  writeFileSync(
    verifiedPath,
    JSON.stringify(
      Object.fromEntries(frameworks.map((f) => [f.name, fingerprint(f)])),
      null,
      2
    ) + "\n"
  );
