import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

const ID = "virtual:page-data";
const RESOLVED = "\0" + ID;

export function readPageData(path: string): unknown {
  return JSON.parse(readFileSync(resolve(path), "utf8"));
}

// The page imports its data from here, never the JSON file itself: whatever this module
// returns is all that reaches the bundle and the prerendered HTML.
export function pageData(path: string): Plugin {
  return {
    name: "page-data",
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return undefined;
      this.addWatchFile(resolve(path));
      return `export default ${JSON.stringify(readPageData(path))};`;
    },
  };
}
