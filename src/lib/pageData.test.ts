import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { aPage } from "../test/fixture";
import { pageModule } from "./pageData.plugin";

const writeData = (data: unknown) => {
  const path = join(mkdtempSync(join(tmpdir(), "page-data-")), "data.json");
  writeFileSync(path, JSON.stringify(data));
  return path;
};

test("hidden contacts never reach the bundled module", () => {
  const path = writeData(aPage({ privacy: { contacts: { email: false } } }, { email: "secret@example.com" }));
  expect(pageModule(path)).not.toContain("secret@example.com");
});

test("invalid data stops the build with the path of the problem", () => {
  const path = writeData({ basics: { name: "Ролло" } });
  expect(() => pageModule(path)).toThrow(/data must have required property 'x'/);
});
