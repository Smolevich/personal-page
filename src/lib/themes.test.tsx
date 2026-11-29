import { render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test } from "vitest";
import { App } from "../App";
import { galleryItems } from "../ThemeGallery";
import { aPage } from "../test/fixture";
import { headHtml } from "./head";
import { resolveLook } from "./look";
import { ALL_STYLES, THEMES, themeCss, screenshotOf } from "./themes";

describe("theme registry", () => {
  test("picks up every folder in themes/ with its author and screenshot", () => {
    const paper = THEMES.find((theme) => theme.name === "paper")!;
    expect(paper.author).toBe("community sample");
    expect(screenshotOf("paper")).toBeTruthy();
    expect(Object.keys(ALL_STYLES)).toEqual(expect.arrayContaining(["blueprint", "editorial", "console", "poster", "paper"]));
  });

  test("a theme resolves to its base palette, its axes and its own fonts", () => {
    expect(resolveLook(undefined, "paper", ALL_STYLES)).toMatchObject({ palette: "paper", figureStyle: "flat", themeName: "paper" });
    expect(resolveLook({ style: "paper", layout: "cards" }, undefined, ALL_STYLES)).toMatchObject({ themeName: "paper", layout: "cards" });
  });

  test("a theme's CSS has a light and a dark palette scoped to the theme", () => {
    const css = themeCss(THEMES.find((theme) => theme.name === "paper")!);
    expect(css).toContain('[data-theme-name="paper"]');
    expect(css).toMatch(/prefers-color-scheme: dark\)\{[^}]*--bg:#1a1815/);
  });

  test("the gallery lists the built-in styles and every theme", () => {
    expect(galleryItems().map((item) => item.name)).toEqual(["blueprint", "editorial", "console", "poster", ...THEMES.map((theme) => theme.name)]);
  });
});

describe("a theme on the page", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  test("x.theme.style names a theme folder and the page wears it, fonts included", () => {
    const html = renderToString(<App data={aPage({ theme: { style: "paper" } })} />);
    expect(html).toContain('data-theme-name="paper"');
    expect(headHtml(aPage({ theme: { style: "paper" } }))).toContain("Literata");
  });

  test("?style=paper switches a page to the theme after hydration", () => {
    window.history.replaceState(null, "", "/?style=paper");
    render(<App data={aPage()} />);
    expect(document.querySelector(".pp")!.getAttribute("data-theme-name")).toBe("paper");
  });

  test("a built-in style carries no theme name", () => {
    expect(renderToString(<App data={aPage({ theme: { style: "console" } })} />)).not.toContain("data-theme-name");
  });
});
