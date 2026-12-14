// The tests of what changed since a base, origin/main by default, as on CI:
// - the coverage of the libraries changed, or depending on one changed:
//   bau, bau-css, bau-router, bau-ui, bau-query and bau-i18n, one at a time;
// - the unit tests of the other packages affected;
// - the build;
// - the e2e tests of the packages affected, one at a time.
// A package is affected when its files changed, or a package it depends on.
// A change at the root of the repository (the lockfile, the workspace, the
// hooks, the scripts) runs all the tests: test:all.
// Usage: node scripts/test-changed.js [base]
import { execFileSync, spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import rubico from "rubico";
import callProp from "rubico/x/callProp.js";
import identity from "rubico/x/identity.js";
import isEmpty from "rubico/x/isEmpty.js";
import pluck from "rubico/x/pluck.js";
import prepend from "rubico/x/prepend.js";

const {
  all,
  and,
  assign,
  eq,
  filter,
  flatMap,
  get,
  map,
  not,
  pipe,
  switchCase,
  tap,
  tryCatch,
} = rubico;

const libraries = new Set([
  "@grucloud/bau",
  "@grucloud/bau-css",
  "@grucloud/bau-router",
  "@grucloud/bau-ui",
  "@grucloud/bau-query",
  "@grucloud/bau-i18n",
]);
// The files outside any package: a change runs all the tests
const rootFiles = [
  "package.json",
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
  "lerna.json",
  ".githooks",
  "scripts",
];

// The package.json of a directory
const readPackage = pipe([
  (directory) => resolve(directory, "package.json"),
  (file) => readFileSync(file, "utf8"),
  JSON.parse,
]);
// The name of the root package of a repository: its scripts run the tests
// of every package
const rootName = pipe([readPackage, get("name")]);

// The output of a command run in a directory with its arguments, trimmed
const output = (directory) => (command) => (args) =>
  execFileSync(command, args, { cwd: directory, encoding: "utf8" }).trim();

// Runs a command in a directory with its arguments, its output shown; rejects
// when it fails
const run = (directory) => (command) => (args) =>
  new Promise((resolveRun, reject) =>
    spawn(command, args, { cwd: directory, stdio: "inherit" })
      .on("error", reject)
      .on(
        "close",
        switchCase([
          eq(identity, 0),
          resolveRun,
          (code) =>
            reject(
              new Error(`${command} ${args.join(" ")} exited with ${code}`)
            ),
        ])
      )
  );
const pnpm = (directory) => run(directory)("pnpm");

// The lines of a text, without the empty ones
const linesOf = pipe([callProp("split", "\n"), filter(Boolean)]);

// --filter arguments for package names
const filtersOf = flatMap((name) => ["--filter", name]);

const isLibrary = pipe([get("name"), (name) => libraries.has(name)]);
const hasScript = (script) => pipe([get(["scripts", script]), Boolean]);

// The packages changed since a commit, or depending on one changed, with their
// scripts. Not the root: its scripts run the tests of every package.
const affectedPackages = ({ root, since }) =>
  pipe(
    [
      "-r",
      "ls",
      "--json",
      "--depth",
      "-1",
      "--filter",
      `...[${since}]`,
      "--filter",
      `!${rootName(root)}`,
    ],
    [
      output(root)("pnpm"),
      JSON.parse,
      map(
        all({
          name: get("name"),
          scripts: pipe([get("path"), readPackage, get("scripts", {})]),
        })
      ),
    ]
  );

// The coverage of the libraries, the unit tests of the others, the build and
// the e2e tests, each step run in the root of the repository when it has
// packages
const runTests = (root) =>
  pipe([
    all({
      coverage: pipe([filter(isLibrary), pluck("name")]),
      unit: pipe([
        filter(and([not(isLibrary), hasScript("test")])),
        pluck("name"),
      ]),
      e2e: pipe([filter(hasScript("test:e2e")), pluck("name")]),
    }),
    // One at a time: in parallel, the browser tests of bau-ui found no tests
    tap.if(pipe([get("coverage"), not(isEmpty)]), ({ coverage }) =>
      pnpm(root)([
        "--workspace-concurrency=1",
        ...filtersOf(coverage),
        "run",
        "test:coverage",
      ])
    ),
    tap.if(pipe([get("unit"), not(isEmpty)]), ({ unit }) =>
      pnpm(root)([...filtersOf(unit), "run", "test"])
    ),
    tap.if(pipe([get("e2e"), not(isEmpty)]), ({ e2e }) =>
      pipe(e2e, [
        tap(() => pnpm(root)(["build"])),
        (names) =>
          pnpm(root)([
            "--workspace-concurrency=1",
            "--no-bail",
            ...filtersOf(names),
            "run",
            "test:e2e",
          ]),
      ])
    ),
  ]);

// { base, root, since }: the packages affected, then their tests
const testAffected = pipe([
  assign({ packages: affectedPackages }),
  switchCase([
    pipe([get("packages"), isEmpty]),
    tap(({ base }) =>
      console.log(`No package changed since ${base}: no tests`)
    ),
    pipe([
      tap(({ base, packages }) =>
        pipe(packages, [
          pluck("name"),
          map(prepend("  ")),
          (lines) =>
            console.log(
              `Packages affected since ${base}:\n${lines.join("\n")}`
            ),
        ])
      ),
      ({ root, packages }) => runTests(root)(packages),
    ]),
  ]),
]);

// { base, root }: the changes since the base, then their tests
const testChanged = pipe([
  // The changes since the base: from where the branch leaves it, as pnpm counts them
  assign({
    since: ({ base, root }) =>
      pipe(["merge-base", base, "HEAD"], [output(root)("git")]),
  }),
  assign({
    rootChanges: ({ root, since }) =>
      pipe(
        ["diff", "--name-only", since, "--", ...rootFiles],
        [output(root)("git"), linesOf]
      ),
  }),
  switchCase([
    pipe([get("rootChanges"), not(isEmpty)]),
    pipe([
      tap(({ rootChanges }) =>
        console.log(
          `Changed at the root: all the tests\n${rootChanges.join("\n")}`
        )
      ),
      ({ root }) => pnpm(root)(["test:all"]),
    ]),
    testAffected,
  ]),
]);

// Every command runs in the root of the repository
pipe(
  {
    base: process.argv[2] ?? "origin/main",
    root: resolve(import.meta.dirname, ".."),
  },
  [
    // A command failing, or git: its message, and a failed exit
    tryCatch(
      testChanged,
      tap((error) => {
        console.error(error.message);
        process.exitCode = 1;
      })
    ),
  ]
);
