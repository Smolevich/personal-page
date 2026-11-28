import { expect, test } from "vitest";
import { change } from "./beforeAfter";

test("a drop is good when lower is better", () => {
  expect(change({ label: "опоздания", before: 23, after: 4, better: "lower" })).toEqual({ percent: -83, text: "−83 %", good: true });
});

test("a rise is good when higher is better", () => {
  expect(change({ label: "доставки", before: 180, after: 240, better: "higher" })).toMatchObject({ text: "+33 %", good: true });
});
