import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test } from "vitest";
import { checkCss, checkThemes } from "./check-themes.mjs";

let root = "";
afterEach(() => void (root && rmSync(root, { recursive: true, force: true })));

// A copy of the real themes/ folder, so every case starts from a theme that passes.
function themesCopy(): string {
  root = mkdtempSync(join(tmpdir(), "themes-"));
  cpSync("themes", root, { recursive: true });
  return root;
}

describe("check-themes", () => {
  test("the shipped themes pass", () => {
    expect(checkThemes("themes")).toEqual([]);
  });

  test("a theme without a screenshot fails", () => {
    const dir = themesCopy();
    rmSync(join(dir, "paper/screenshot.png"));
    expect(checkThemes(dir)).toContain("paper: no screenshot.png");
  });

  test("theme.json must match the schema and the folder name", () => {
    const dir = themesCopy();
    writeFileSync(join(dir, "paper/theme.json"), JSON.stringify({ name: "other", label: "x", author: "x" }));
    const errors = checkThemes(dir).join("\n");
    expect(errors).toContain("must have required property 'palette'");
    expect(errors).toContain('name "other" differs from the folder name');
  });

  test("broken JSON and a value that could break out of the CSS rule fail", () => {
    const dir = themesCopy();
    writeFileSync(join(dir, "paper/theme.json"), "{ nope");
    expect(checkThemes(dir).join()).toContain("not valid JSON");
    cpSync("themes/paper/theme.json", join(dir, "paper/theme.json"));
    const theme = JSON.parse(readFileSync(join(dir, "paper/theme.json"), "utf8"));
    theme.palette.light.bg = "red}body{display:none";
    writeFileSync(join(dir, "paper/theme.json"), JSON.stringify(theme));
    expect(checkThemes(dir).join()).toContain("/palette/light/bg must match pattern");
  });

  test("a built-in style name cannot be taken", () => {
    const dir = themesCopy();
    cpSync(join(dir, "paper"), join(dir, "poster"), { recursive: true });
    expect(checkThemes(dir)).toContain("poster: the name is taken by a built-in style");
  });
});

describe("theme.css", () => {
  const scoped = (body: string) => `.pp[data-theme-name="paper"] { ${body} }`;

  test("Google Fonts and local files are allowed", () => {
    expect(checkCss(`@import url("https://fonts.googleapis.com/css2?family=Literata");\n${scoped("background: url(./paper.png);")}`, "paper")).toEqual([]);
  });

  test("any other remote host is rejected, in @import and in url()", () => {
    expect(checkCss('@import "https://example.com/x.css";', "paper")).toHaveLength(1);
    expect(checkCss(scoped("background: url(//tracker.example/p.gif);"), "paper")[0]).toContain("tracker.example");
  });

  test("a script tag is rejected", () => {
    expect(checkCss(`${scoped("")}</style><script>alert(1)</script>`, "paper")).toContain("theme.css contains <script>");
  });

  test("a rule that reaches outside the theme is rejected", () => {
    expect(checkCss("body { display: none }", "paper")[0]).toContain('selector "body"');
    expect(checkCss(`@media (min-width: 600px) { ${scoped("color: red;")} }\n@keyframes a { from { opacity: 0 } to { opacity: 1 } }`, "paper")).toEqual([]);
  });
});
