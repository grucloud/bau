import assert from "node:assert";
import { createHash } from "node:crypto";
import os from "node:os";
import { callProp, get, pipe, pluck, tap } from "riocuru";

import { resolvePath, writeText } from "./files.js";

export const extractCSS = pipe(
  get("document"),
  tap((document) => {
    assert(document);
  }),
  callProp("getElementsByTagName", "style"),
  Array.from,
  pluck("innerHTML"),
  callProp("join", os.EOL)
);

const sha256 = (content) => createHash("sha256").update(content).digest("hex");

export const inferCssFileName = pipe(
  get("cssContent"),
  tap((cssContent) => {
    assert(cssContent);
  }),
  sha256,
  callProp("substring", 0, 10),
  (hash) => `bau-css.${hash}.css`
);

export const writeExtractedCss = ({ site, cssContent, cssFilename }) =>
  pipe(
    site,
    tap(() => {
      assert(cssContent);
      assert(site.rootDir);
      assert(site.outDir);
    }),
    ({ rootDir, outDir }) => [rootDir, outDir, cssFilename],
    resolvePath,
    writeText(cssContent)
  );
