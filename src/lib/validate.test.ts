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

  test("every worked case in INTERVIEW.md is a valid case", () => {
    const blocks = [...readFileSync("INTERVIEW.md", "utf8").matchAll(/```json\n([\s\S]*?)\n```/g)].map((m) => JSON.parse(m[1]));
    expect(blocks.length).toBeGreaterThanOrEqual(2);
    expect(validate(aPage({ cases: blocks }))).toEqual({ errors: [], warnings: [] });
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

  test("rejects cases.only pointing at a case that does not exist", () => {
    const { errors } = validate(aPage({ cases: [aCase()], page: { blocks: [{ type: "cases", props: { only: ["orders", "ghost"] } }] } }));
    expect(errors).toEqual(['x.page.blocks[0].props.only: no case with id "ghost"']);
  });

  test("warns when a stack dot names a company that is not in work", () => {
    const { warnings } = validate(aPage({ stack: [{ group: "Навыки", items: [{ name: "Go", at: ["Ночная логистка"] }] }] }));
    expect(warnings[0]).toContain('"Ночная логистка" is not a work[].name');
  });

  test("warns when a hero variant lacks the data it draws", () => {
    expect(validate(aPage({ theme: { hero: "number" } })).warnings.join("\n")).toContain("number hero needs x.hero.facts[0]");
  });

  test("stops the build on an email or phone typed into any text while its flag is off", () => {
    const { errors } = validate(
      aPage({ contact: { text: "Пишите на hidden@example.com" }, cases: [aCase({ result: "Звоните +7 999 123-45-67, расскажу." })] }),
    );
    expect(errors).toEqual([
      "x.contact.text contains an email, but x.privacy.contacts.email is off — remove it from the text",
      "x.cases[0].result contains a phone number, but x.privacy.contacts.phone is off — remove it from the text",
    ]);
  });

  test("an email in text is fine once the email flag is on", () => {
    const data = aPage({ contact: { text: "Пишите на me@example.com" }, privacy: { contacts: { email: true } } });
    expect(validate(data).errors).toEqual([]);
  });

  test("warns when a result has no number to show", () => {
    const { warnings } = validate(aPage({ cases: [aCase({ result: "Стало лучше." })] }));
    expect(warnings[0]).toContain("has no number");
  });
});

test("x.theme.style accepts a built-in style or a theme folder and rejects anything else", () => {
  const withStyle = (style: string) => aPage({ theme: { style, switcher: [style] } });
  expect(validate(withStyle("paper"), ["paper"]).errors).toEqual([]);
  expect(validate(withStyle("nope"), ["paper"]).errors.join()).toContain('x.theme.style "nope"');
});
