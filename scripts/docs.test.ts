import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, test } from "vitest";

const read = (f: string) => readFileSync(f, "utf8");
const rootDocs = readdirSync(".").filter((f) => f.endsWith(".md"));

describe("questionnaire docs", () => {
  test("every relative markdown link in the root docs resolves", () => {
    const broken: string[] = [];
    for (const file of rootDocs.concat("interview/answers.example.md")) {
      for (const [, target] of read(file).matchAll(/\]\(([^)#\s:]+)(?:#[^)]*)?\)/g)) {
        if (!existsSync(target)) broken.push(`${file} -> ${target}`);
      }
    }
    expect(broken).toEqual([]);
  });

  test("the two language versions link to each other", () => {
    expect(read("QUESTIONNAIRE.md")).toContain("(QUESTIONNAIRE.ru.md)");
    expect(read("QUESTIONNAIRE.ru.md")).toContain("(QUESTIONNAIRE.md)");
  });

  test("the old ANKETA.md is only a stub and nothing else links to it", () => {
    expect(read("ANKETA.md").split("\n").filter(Boolean).length).toBeLessThanOrEqual(4);
    const linking = rootDocs.filter((f) => f !== "ANKETA.md" && read(f).includes("ANKETA"));
    expect(linking).toEqual([]);
  });

  test("the answers log is git-ignored except for its template", () => {
    const ignored = (p: string) => {
      try {
        execFileSync("git", ["check-ignore", "-q", p]);
        return true;
      } catch {
        return false;
      }
    };
    expect(ignored("interview/answers.md")).toBe(true);
    expect(ignored("interview/answers.example.md")).toBe(false);
  });

  test("agents are told to append to the answers file", () => {
    for (const f of ["AGENT.md", "INTERVIEW.md"]) expect(read(f)).toContain("interview/answers.md");
    expect(read("AGENT.md")).toMatch(/never overwrite/);
  });
});
