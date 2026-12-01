import { expect, test } from "vitest";
import { pluralRu } from "./plural";

const rows = { one: "строка", few: "строки", many: "строк" };

test.each([
  [1, "строка"],
  [2, "строки"],
  [5, "строк"],
  [11, "строк"],
  [21, "строка"],
  [22, "строки"],
])("%i → %s", (count, word) => {
  expect(pluralRu(count, rows)).toBe(word);
});
