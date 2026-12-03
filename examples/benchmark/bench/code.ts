import { readdir, readFile } from "node:fs/promises";

// The code of an implementation: the html, js, jsx, svelte, ts and vue files of its
// folder, without their comments (license headers included) and the lines
// left blank. The data shared by all, ../common, is left out.

export type Code = {
  files: string[];
  characters: number;
};

const withoutComments = (source: string) =>
  source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .filter((line) => line.trim() && !line.trim().startsWith("//"));

export const codeOf = async (dir: string, name: string): Promise<Code> => {
  const folder = `${dir}frameworks/${name}/`;
  const files = (await readdir(folder))
    .filter((file) => /\.(html|js|jsx|svelte|ts|vue)$/.test(file))
    .sort();
  const lines = (
    await Promise.all(files.map((file) => readFile(`${folder}${file}`, "utf8")))
  ).flatMap(withoutComments);
  return {
    files,
    characters: lines.reduce((sum, line) => sum + line.length, 0),
  };
};
