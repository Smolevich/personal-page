import { expect, test } from "vitest";
import { change } from "./beforeAfter";

test("a drop is good when lower is better", () => {
  expect(change({ label: "опоздания", before: 23, after: 4, better: "lower" }).good).toBe(true);
});

test("a rise is good when higher is better", () => {
  expect(change({ label: "доставки", before: 180, after: 240, better: "higher" }).good).toBe(true);
});

test("without the person's own figure the change is shown as their two numbers, never a percent", () => {
  expect(change({ label: "подача", before: 25, after: 12, unit: "мин" }).text).toBe("25 → 12 мин");
});

test("a percent appears only when the person named it", () => {
  expect(change({ label: "подача", before: 25, after: 12, unit: "мин", change: "≈ −50 %" }).text).toBe("≈ −50 %");
});
