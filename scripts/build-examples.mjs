// Builds every data/examples/<name>.json except the main demo into dist/examples/<name>/,
// so the published demo can show people from different fields. Run after `npm run build`.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const base = process.env.BASE_PATH ?? "/personal-page/";
const skip = new Set(["rollo"]);
const run = (args, env) => execFileSync("npx", args, { stdio: "inherit", env: { ...process.env, ...env } });

for (const file of readdirSync("data/examples").filter((name) => name.endsWith(".json"))) {
  const name = file.replace(/\.json$/, "");
  if (skip.has(name)) continue;
  const env = { DATA_PATH: `data/examples/${file}`, BASE_PATH: `${base}examples/${name}/` };
  const out = `dist/examples/${name}`;
  run(["vite", "build", "--outDir", out, "--emptyOutDir"], env);
  run(["vite", "build", "--ssr", "src/entry-server.tsx", "--outDir", "dist-ssr"], env);
  run(["node", "scripts/prerender.mjs", out], env);
}
