#!/bin/sh
# The tests of what changed since a base, origin/main by default, as on CI:
# - the coverage of the libraries changed, or depending on one changed:
#   bau, bau-css, bau-router, bau-ui and bau-query, one at a time;
# - the unit tests of the other packages affected;
# - the build;
# - the e2e tests of the packages affected, one at a time.
# A package is affected when its files changed, or a package it depends on.
# A change at the root of the repository (the lockfile, the workspace, the
# hooks, this script) runs all the tests: test:all.
# Usage: scripts/test-changed.sh [base]
set -e
base="${1:-origin/main}"
cd "$(git rev-parse --show-toplevel)"

# The changes since the base: from where the branch leaves it, as pnpm counts them
since=$(git merge-base "$base" HEAD)

# The files at the root, outside any package: all the tests
root_changes=$(git diff --name-only "$since" -- package.json pnpm-lock.yaml pnpm-workspace.yaml lerna.json .githooks scripts)
if [ -n "$root_changes" ]; then
  echo "Changed at the root: all the tests"
  echo "$root_changes"
  exec pnpm test:all
fi

# The packages affected, one per line: the name, then its scripts among test and test:e2e.
# Not the root: its scripts run the tests of every package.
root=$(node -p 'require("./package.json").name')
affected=$(pnpm -r --filter "...[$since]" --filter "!$root" exec node -p \
  'const { name, scripts = {} } = require("./package.json"); [name, ...["test", "test:e2e"].filter((script) => scripts[script])].join(" ")' \
  2>/dev/null || true)
if [ -z "$affected" ]; then
  echo "No package changed since $base: no tests"
  exit 0
fi
echo "Packages affected since $base:"
echo "$affected" | cut -d" " -f1 | sed 's/^/  /'

libraries="@grucloud/bau @grucloud/bau-css @grucloud/bau-router @grucloud/bau-ui @grucloud/bau-query"
# --filter arguments: the libraries affected for their coverage, the others with a
# test script for their unit tests, all those with a test:e2e script for their e2e tests
coverage_filters=""
test_filters=""
e2e_filters=""
while read -r name scripts; do
  case " $libraries " in
    *" $name "*) coverage_filters="$coverage_filters --filter $name" ;;
    *) case " $scripts " in *" test "*) test_filters="$test_filters --filter $name" ;; esac ;;
  esac
  case " $scripts " in *" test:e2e "*) e2e_filters="$e2e_filters --filter $name" ;; esac
done <<EOF_AFFECTED
$affected
EOF_AFFECTED

if [ -n "$coverage_filters" ]; then
  # One at a time: in parallel, the browser tests of bau-ui found no tests
  pnpm --workspace-concurrency=1 $coverage_filters run test:coverage
fi
if [ -n "$test_filters" ]; then
  pnpm $test_filters run test
fi
if [ -n "$e2e_filters" ]; then
  pnpm build
  pnpm --workspace-concurrency=1 --no-bail $e2e_filters run test:e2e
fi
