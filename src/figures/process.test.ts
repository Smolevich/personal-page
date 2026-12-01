import { describe, expect, test } from "vitest";
import { frames, PRESETS, resolveProcess, scenarios } from "./process";

const supplier = resolveProcess({ preset: "supplier-order" });

describe("process figure", () => {
  test("every preset offers all four scenarios", () => {
    for (const name of Object.keys(PRESETS) as (keyof typeof PRESETS)[]) {
      expect(scenarios(resolveProcess({ preset: name }))).toEqual(["happy", "retry", "compensation", "exit"]);
    }
  });

  test("the happy path ends with every step done and the outcome lit", () => {
    const last = frames(supplier, "happy").at(-1)!;
    expect(last.states).toEqual(["ok", "ok", "ok", "ok"]);
    expect(last.outcomeOn).toBe(true);
  });

  test("compensation undoes the steps before the failure and skips the ones after", () => {
    const last = frames(supplier, "compensation").at(-1)!;
    expect(last.states).toEqual(["undo", "undo", "bad", "skip"]);
    expect(last.compensationOn).toBe(true);
  });

  test("a retry repeats the step as many times as the data says before moving on", () => {
    const run = frames(resolveProcess({ preset: "supplier-order", retry: { at: "confirm", attempts: 4 } }), "retry");
    expect(run.filter((frame) => frame.retryOn)).toHaveLength(3);
    expect(run.at(-1)!.states.every((state) => state === "ok")).toBe(true);
  });

  test("an exit stops the process and says why", () => {
    const last = frames(supplier, "exit").at(-1)!;
    expect(last.states).toEqual(["ok", "skip", "skip", "skip"]);
    expect(last.readout).toContain("кафе ничего не заказало");
  });

  test("without an outcome in the data the readout says 'готово' once", () => {
    const own = resolveProcess({ steps: [{ id: "a", title: "Принять" }] });
    expect(frames(own, "happy").at(-1)!.readout).toBe("готово");
  });

  test("replacing a preset's steps drops branches that point at steps that are gone", () => {
    const own = resolveProcess({ preset: "supplier-order", steps: [{ id: "a", title: "A" }, { id: "b", title: "B" }] });
    expect(own.exits).toEqual([]);
    expect(own.retry).toBeUndefined();
    expect(scenarios(own)).toEqual(["happy"]);
  });
});
