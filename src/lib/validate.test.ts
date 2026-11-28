import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { aCase, aPage } from "../test/fixture";
import { validate } from "./validate";

const demo = JSON.parse(readFileSync("data/examples/rollo.json", "utf8"));

describe("validate", () => {
  test("accepts the demo data without warnings", () => {
    expect(validate(demo)).toEqual({ errors: [], warnings: [] });
  });

  test.each(readdirSync("data/examples"))("example %s is valid and complete", (file) => {
    expect(validate(JSON.parse(readFileSync(`data/examples/${file}`, "utf8")))).toEqual({ errors: [], warnings: [] });
  });

  // Whatever a person puts in data/data.json, the suite only asks that it is valid:
  // an honest result without a number is a warning, never a failing test.
  test("the page's own data/data.json is valid", () => {
    expect(validate(JSON.parse(readFileSync("data/data.json", "utf8"))).errors).toEqual([]);
  });

  test.each(["customer", "problem", "decision", "why", "result"])("rejects a case without %s", (field) => {
    const broken = { ...aCase() } as Record<string, unknown>;
    delete broken[field];
    const { errors } = validate(aPage({ cases: [broken as never] }));
    expect(errors.join("\n")).toContain(field);
  });

  test("rejects a customer that is neither internal nor external", () => {
    const { errors } = validate(aPage({ cases: [aCase({ customer: { name: "сеть", kind: "partner" as never } })] }));
    expect(errors.join("\n")).toMatch(/internal, external/);
  });

  test("rejects a block type the catalog does not know", () => {
    const { errors } = validate(aPage({ page: { blocks: [{ type: "carousel" }] } }));
    expect(errors).toEqual(['x.page.blocks[0].type "carousel" is not in blocks.json']);
  });

  test("rejects a section block where a case expects a figure", () => {
    const { errors } = validate(aPage({ cases: [aCase({ figure: { type: "stats" } })] }));
    expect(errors[0]).toContain("is a section block; a figure block goes here");
  });

  test("checks figure props against the catalog", () => {
    const { errors } = validate(aPage({ cases: [aCase({ figure: { type: "process", props: { preset: "laundry" } } })] }));
    expect(errors.join("\n")).toContain("x.cases[0].figure.props/preset");
  });

  test("warns when a result has no number to show", () => {
    const { warnings } = validate(aPage({ cases: [aCase({ result: "Стало лучше." })] }));
    expect(warnings[0]).toContain("has no number");
  });
});
