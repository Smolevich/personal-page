import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { applyPrivacy } from "./privacy";
import type { PageData } from "./types";
import { assertValid } from "./validate";

const ID = "virtual:page-data";
const RESOLVED = "\0" + ID;

export const themeNames = (dir = "themes"): string[] =>
  existsSync(dir) ? readdirSync(dir).filter((name) => existsSync(resolve(dir, name, "theme.json"))) : [];

export function loadPageData(path: string): PageData {
  const raw: unknown = JSON.parse(readFileSync(resolve(path), "utf8"));
  return applyPrivacy(assertValid(raw, path, themeNames()));
}

// The page imports its data from here, never the JSON file itself: only what survives
// validation and privacy reaches the bundle and the prerendered HTML.
export function pageModule(path: string): string {
  return `export default ${JSON.stringify(loadPageData(path))};`;
}

export function pageData(path: string): Plugin {
  return {
    name: "page-data",
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return undefined;
      this.addWatchFile(resolve(path));
      return pageModule(path);
    },
  };
}
