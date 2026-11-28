import { expect, test } from "vitest";
import catalog from "../../blocks.json";
import { resolveLook, STYLES } from "./look";

test("blocks.json describes exactly the styles the code has, with the same axes", () => {
  const described = Object.fromEntries(
    Object.entries(catalog.styles.presets).map(([name, { palette, figureStyle, hero, layout }]) => [name, { palette, figureStyle, hero, layout }]),
  );
  const actual = Object.fromEntries(Object.entries(STYLES).map(([name, { label, ...axes }]) => [name, axes]));
  expect(described).toEqual(actual);
});

test("a choice from the switcher replaces the whole look, data overrides only the initial one", () => {
  expect(resolveLook({ style: "poster", layout: "classic" })).toMatchObject({ palette: "bold", layout: "classic" });
  expect(resolveLook({ style: "poster", layout: "classic" }, "editorial")).toMatchObject({ palette: "editorial", layout: "editorial" });
});
