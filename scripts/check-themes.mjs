// Checks every themes/<name>/ before it can reach the published demo: the theme.json contract,
// a screenshot for the gallery, and a theme.css that cannot load anything from outside.
import Ajv from "ajv";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const BUILT_IN = ["blueprint", "editorial", "console", "poster"];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];
const MAX_SCREENSHOT = 400 * 1024;

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

export function checkCss(css, name) {
  const errors = [];
  const text = stripComments(css);
  if (/<\s*\/?\s*script/i.test(css)) errors.push("theme.css contains <script>");
  if (/expression\s*\(|javascript:|behavior\s*:|-moz-binding/i.test(text)) errors.push("theme.css contains executable CSS");
  const refs = [...text.matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)|url\(\s*["']?([^"')\s]+)/gi)].map((m) => m[1] ?? m[2]);
  for (const ref of refs) {
    const remote = /^(https?:)?\/\//i.test(ref);
    if (remote && !FONT_HOSTS.includes(new URL(ref, "https://x").hostname)) errors.push(`theme.css loads ${ref}; only ${FONT_HOSTS.join(" and ")} are allowed`);
  }
  const scope = new RegExp(`\\[data-theme-name=["']?${name}["']?\\]`);
  for (const [, selector] of text.matchAll(/([^{}]+)\{/g)) {
    const trimmed = selector.trim();
    if (trimmed.startsWith("@") || /^(from|to|\d+(\.\d+)?%)(\s*,\s*(from|to|\d+(\.\d+)?%))*$/.test(trimmed)) continue;
    for (const part of trimmed.split(","))
      if (!scope.test(part)) errors.push(`theme.css selector "${part.trim()}" is not scoped to [data-theme-name="${name}"]`);
  }
  return errors;
}

export function checkTheme(dir, validateJson) {
  const name = dir.split(/[\\/]/).filter(Boolean).pop();
  const errors = [];
  const jsonPath = join(dir, "theme.json");
  if (!existsSync(jsonPath)) return [`${name}: no theme.json`];
  let theme;
  try {
    theme = JSON.parse(readFileSync(jsonPath, "utf8"));
  } catch (error) {
    return [`${name}: theme.json is not valid JSON (${error.message})`];
  }
  if (!validateJson(theme)) errors.push(...validateJson.errors.map((e) => `${name}: theme.json${e.instancePath} ${e.message}`));
  if (theme.name !== name) errors.push(`${name}: theme.json name "${theme.name}" differs from the folder name`);
  if (BUILT_IN.includes(name)) errors.push(`${name}: the name is taken by a built-in style`);
  const shot = join(dir, "screenshot.png");
  if (!existsSync(shot)) errors.push(`${name}: no screenshot.png`);
  else if (statSync(shot).size > MAX_SCREENSHOT) errors.push(`${name}: screenshot.png is over ${MAX_SCREENSHOT / 1024} KB`);
  const cssPath = join(dir, "theme.css");
  if (existsSync(cssPath)) errors.push(...checkCss(readFileSync(cssPath, "utf8"), name).map((e) => `${name}: ${e}`));
  return errors;
}

export function checkThemes(root = "themes") {
  const schema = JSON.parse(readFileSync(join(root, "theme.schema.json"), "utf8"));
  const validateJson = new Ajv({ allErrors: true, strict: false }).compile(schema);
  return readdirSync(root)
    .filter((entry) => statSync(join(root, entry)).isDirectory())
    .flatMap((entry) => checkTheme(join(root, entry), validateJson));
}

if (import.meta.url === pathToFileURL(resolve(process.argv[1] ?? "")).href) {
  const errors = checkThemes(process.argv[2] ?? "themes");
  for (const error of errors) console.error(`✗ ${error}`);
  if (errors.length) process.exit(1);
  console.log(`themes ok: ${readdirSync(process.argv[2] ?? "themes").filter((e) => !e.endsWith(".json")).join(", ")}`);
}
