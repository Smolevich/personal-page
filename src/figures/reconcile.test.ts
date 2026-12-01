import { expect, test } from "vitest";
import { summary, type Row } from "./reconcile";

const rows = (n: number): Row[] => Array.from({ length: n }, (_, i) => ({ key: `r${i}`, status: "match" }));

test("the row count agrees with its number in Russian", () => {
  expect(summary(rows(2))).toMatch(/^2 строки ·/);
  expect(summary(rows(1))).toMatch(/^1 строка ·/);
  expect(summary(rows(7))).toMatch(/^7 строк ·/);
});
