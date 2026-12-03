import { readFile } from "node:fs/promises";
import { brotliCompressSync, gzipSync, constants } from "node:zlib";

// The size of the JavaScript of a framework page in the production build:
// its module script and the chunks it preloads, minified, then compressed

export type Size = {
  files: string[];
  // Bytes
  minified: number;
  gzip: number;
  brotli: number;
};

export const sizeOf = async (dist: string, name: string): Promise<Size> => {
  const html = await readFile(`${dist}frameworks/${name}/index.html`, "utf8");
  const files = [
    ...html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g),
    ...html.matchAll(/<link[^>]*rel="modulepreload"[^>]*href="([^"]+)"/g),
  ].map((match) => match[1]);
  if (!files.length) throw new Error(`No script in the page of ${name}`);
  const code = Buffer.concat(
    await Promise.all(
      files.map((file) => readFile(`${dist}${file.replace(/^\//, "")}`))
    )
  );
  return {
    files,
    minified: code.length,
    gzip: gzipSync(code, { level: 9 }).length,
    brotli: brotliCompressSync(code, {
      params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
    }).length,
  };
};

export const SIZES = [
  { id: "minified", label: "minified" },
  { id: "gzip", label: "gzip" },
  { id: "brotli", label: "brotli" },
] as const;
