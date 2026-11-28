import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { App } from "../App";
import { aCase, aPage } from "../test/fixture";
import { CATALOG, validate } from "../lib/validate";
import { FIGURES, SECTIONS } from "./registry";

describe("block registry and blocks.json", () => {
  test("every catalog entry has a component and every component has a catalog entry", () => {
    const sections = CATALOG.filter((entry) => entry.kind === "section").map((entry) => entry.type);
    const figures = CATALOG.filter((entry) => entry.kind === "figure").map((entry) => entry.type);
    expect(sections.sort()).toEqual(Object.keys(SECTIONS).sort());
    expect(figures.sort()).toEqual(Object.keys(FIGURES).sort());
  });

  test.each(CATALOG.map((entry) => [entry.type, entry] as const))("the %s example is valid data and renders", (_, entry) => {
    const data =
      entry.kind === "section"
        ? aPage({ cases: [aCase()], page: { blocks: [entry.example] } })
        : aPage({ cases: [aCase({ figure: entry.example })], page: { blocks: [{ type: "cases" }] } });
    expect(validate(data).errors).toEqual([]);
    expect(() => renderToString(<App data={data} />)).not.toThrow();
  });
});
