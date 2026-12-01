import { describe, expect, test } from "vitest";
import { describeSources, pageLang } from "./sources";

describe("sources line", () => {
  test("'self' reads as plain Russian on a Russian page", () => {
    expect(describeSources(["self", "все факты демо выдуманы"], "ru")).toBe("Откуда факты: со слов автора, все факты демо выдуманы.");
  });

  test("'self' reads as plain English on an English page", () => {
    expect(describeSources(["self"], "en")).toBe("Where the facts come from: in the author's words.");
  });

  test("the page language follows the person's own words", () => {
    expect(pageLang(["Rollo", "Тимлид"])).toBe("ru");
    expect(pageLang(["Rollo", "Tech lead"])).toBe("en");
  });
});
