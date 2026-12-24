import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import { promisify } from "node:util";

const command = path.resolve(import.meta.dirname, "../src/server/bausaurus.js");

const templateDir = path.resolve(
  import.meta.dirname,
  "../example/bausaurus-template"
);

// Enough pages to find a "-" in one of their hashes, when they may have one
const PAGE_COUNT = 60;

describe("bausaurus build", () => {
  let rootDir;

  // A copy of the template, with more pages
  before(async () => {
    rootDir = await fs.realpath(
      await fs.mkdtemp(path.join(os.tmpdir(), "bausaurus-"))
    );
    await fs.cp(templateDir, rootDir, {
      recursive: true,
      filter: (source) =>
        !["node_modules", "dist"].includes(path.basename(source)),
    });
    await fs.symlink(
      path.join(templateDir, "node_modules"),
      path.join(rootDir, "node_modules")
    );
    await Promise.all(
      Array.from({ length: PAGE_COUNT }, (_, index) =>
        fs.writeFile(
          path.join(rootDir, `docs/Page${index}.md`),
          `---\ntitle: Page ${index}\n---\n\n# Page ${index}\n`
        )
      )
    );
    await promisify(execFile)(process.execPath, [command, "build"], {
      cwd: rootDir,
    });
  });

  after(() => fs.rm(rootDir, { recursive: true, force: true }));

  it("writes the html of every page", async () => {
    const html = await fs.readFile(
      path.join(rootDir, "dist/docs/Page7.html"),
      "utf-8"
    );
    assert.match(html, /<title>Page 7/);
  });

  it("gives the hash of every page to the router", async () => {
    const hashMap = JSON.parse(
      await fs.readFile(path.join(rootDir, "dist/docs/hashmap.json"), "utf-8")
    );
    const pages = Object.entries(hashMap);
    assert.equal(pages.length, PAGE_COUNT + 1);
    // The url of the router, see bausaurus-core/router.js
    await Promise.all(
      pages.map(([pathname, hash]) =>
        fs.access(path.join(rootDir, `dist/assets${pathname}.md-${hash}.js`))
      )
    );
  });
});
