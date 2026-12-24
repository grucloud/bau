import fs from "node:fs/promises";
import Path from "node:path";

export const readText = (path) => fs.readFile(path, "utf-8");

export const writeText = (content) => (path) => fs.writeFile(path, content);

export const makeDirectory = (path) => fs.mkdir(path, { recursive: true });

export const resolveIn = (directory) => (name) => Path.resolve(directory, name);

export const joinPath = (segments) => Path.join(...segments);

export const resolvePath = (segments) => Path.resolve(...segments);

export const makeParentDirectory = (path) => makeDirectory(Path.dirname(path));
