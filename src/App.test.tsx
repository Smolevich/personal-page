import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { App } from "./App";
import { headHtml } from "./lib/head";
import { applyPrivacy } from "./lib/privacy";
import type { PageData } from "./lib/types";
import { aCase, aPage } from "./test/fixture";

const demo: PageData = applyPrivacy(JSON.parse(readFileSync("data/examples/rollo.json", "utf8")));

describe("page", () => {
  test("renders blocks in the order the data lists them", () => {
    const data = aPage({ cases: [aCase()], page: { blocks: [{ type: "cases", props: { title: "Кейсы" } }, { type: "hero" }] } });
    const html = renderToString(<App data={data} />);
    expect(html.indexOf("Кейсы")).toBeLessThan(html.indexOf("<h1>"));
  });

  test("a disabled block is not rendered", () => {
    const data = aPage({ cases: [aCase()], page: { blocks: [{ type: "hero" }, { type: "cases", enabled: false }] } });
    render(<App data={data} />);
    expect(screen.queryByText("Заказы поставщикам")).toBeNull();
  });

  test("every case shows the customer and the situation, decision, why and result in that order", () => {
    render(<App data={demo} />);
    const card = document.getElementById("case-supplier-orders")!;
    expect(within(card).getByText("отдел закупок")).toBeTruthy();
    expect(within(card).getByText("· внутри организации")).toBeTruthy();
    const headings = within(card).getAllByRole("heading", { level: 4 }).map((h) => h.textContent);
    expect(headings).toEqual(["!Ситуация", "→Решение", "?Почему так", "✓Результат"]);
    expect(within(card).getByText("Готовая закупочная система")).toBeTruthy();
  });

  test("the demo shows three different figure kinds across its cases", () => {
    render(<App data={demo} />);
    expect(screen.getByText("Подтвердить у поставщика")).toBeTruthy();
    expect(screen.getByText("кафе ничего не заказало — дальше не идём")).toBeTruthy();
    expect(screen.getByText(/совпало 4 · расхождений 1 · без пары 2/)).toBeTruthy();
    expect(screen.getByText("23 → 4 %")).toBeTruthy();
  });

  test("reconcile rows taken from a preset are labelled as an illustration, the person's own rows are not", () => {
    const page = (rows?: unknown) =>
      aPage({ cases: [aCase({ figure: { type: "reconcile", props: { preset: "schedule-attendance", ...(rows ? { rows } : {}) } } })], page: { blocks: [{ type: "cases" }] } });
    expect(renderToString(<App data={page()} />)).toContain("Строки — условный пример.");
    const own = [{ key: "A", left: "1", right: "1", status: "match" }, { key: "B", left: "2", right: "3", status: "mismatch" }];
    expect(renderToString(<App data={page(own)} />)).not.toContain("условный пример");
  });

  test("an invented recommendation says so on the page", () => {
    render(<App data={demo} />);
    expect(screen.getAllByText("Персонаж выдуман: это демо шаблона")).toHaveLength(2);
  });

  test("a contact hidden by privacy does not appear anywhere in the markup", () => {
    const data = applyPrivacy(
      aPage({ page: { blocks: [{ type: "hero" }, { type: "contact" }] } }, {
        email: "hidden@example.com",
        profiles: [{ network: "Telegram", url: "https://t.me/hidden" }],
      }),
    );
    const html = renderToString(<App data={data} />);
    expect(html).not.toContain("hidden@example.com");
    expect(html).not.toContain("t.me/hidden");
  });

  test("offers a style switcher only when the data asks for one", () => {
    render(<App data={demo} />);
    expect(screen.getByRole("group", { name: "Стиль страницы" })).toBeTruthy();
    render(<App data={aPage()} />);
    expect(screen.getAllByRole("group", { name: "Стиль страницы" })).toHaveLength(1);
  });

  test("a style sets palette, figures, hero and layout, and data can override one axis", () => {
    const html = renderToString(<App data={aPage({ theme: { style: "console", layout: "classic" } })} />);
    expect(html).toContain('data-skin="night"');
    expect(html).toContain('data-figure="flat"');
    expect(html).toContain('data-hero="number"');
    expect(html).toContain('data-layout="classic"');
  });

  test("the number hero shows the first fact large and the stats skip it", () => {
    const facts = [{ value: "99,3 %", label: "без ручного разбора" }, { value: "60 кафе", label: "каждую ночь" }];
    render(<App data={aPage({ hero: { facts }, theme: { hero: "number" }, page: { blocks: [{ type: "hero" }, { type: "stats" }] } })} />);
    expect(screen.getAllByText("99,3 %")).toHaveLength(1);
    expect(screen.getByText("60 кафе")).toBeTruthy();
  });

  test("the dashboard puts the profile in a sidebar and the work beside it", () => {
    render(<App data={{ ...demo, x: { ...demo.x, theme: { style: "console" } } }} />);
    const side = document.querySelector(".dash-side")!;
    expect(within(side as HTMLElement).getByRole("heading", { level: 1, name: "Ролло Полоскун" })).toBeTruthy();
    expect(side.querySelector("#cases")).toBeNull();
    expect(document.querySelector(".dash-main #cases")).toBeTruthy();
  });

  test("outside the isometric style the hero line is drawn flat with readable station names", () => {
    render(<App data={{ ...demo, x: { ...demo.x, theme: { style: "console", hero: "machine" } } }} />);
    expect(document.querySelector(".iso-stage")).toBeNull();
    expect(screen.getAllByText("Сортировка").some((el) => el.closest(".fl-st"))).toBe(true);
  });

  test("token overrides from the data reach the page", () => {
    const html = renderToString(<App data={aPage({ theme: { tokens: { accent: "#ff00aa" } } })} />);
    expect(html).toContain("--acc:#ff00aa");
  });

  // Regression: in editorial the accent only reached thin rules; links, bold words and the
  // portrait initials read --acc-ink, so the page kept the palette's own brick red.
  test("an accent override also recolours accent text and fills", () => {
    const html = renderToString(<App data={aPage({ theme: { style: "editorial", tokens: { accent: "#ff00aa" } } })} />);
    for (const name of ["--acc-ink", "--acc-soft", "--acc-top", "--acc-s0"])
      expect(html).toMatch(new RegExp(`${name}:[^;"]*#ff00aa`));
  });

  test("an explicit accentSoft wins over the one derived from accent", () => {
    const html = renderToString(<App data={aPage({ theme: { tokens: { accent: "#ff00aa", accentSoft: "#fde" } } })} />);
    expect(html).toContain("--acc-soft:#fde");
  });
});

describe("head", () => {
  test("a page is noindex until the data says otherwise", () => {
    expect(headHtml(aPage())).toContain('name="robots" content="noindex, nofollow"');
    expect(headHtml(aPage({ privacy: { noindex: false } }))).not.toContain("noindex");
  });

  test("carries the title and description for link previews", () => {
    const head = headHtml(demo);
    expect(head).toContain('<meta property="og:title" content="Ролло Полоскун — Tech Lead, Ночная логистика" />');
    expect(head).toContain("чинится сама");
  });

  test("loads only the fonts of the page's own style", () => {
    expect(headHtml(aPage({ theme: { style: "editorial" } }))).toContain("Playfair+Display");
    expect(headHtml(aPage({ theme: { style: "editorial" } }))).toContain("Caveat");
    expect(headHtml(aPage())).not.toContain("Playfair");
  });
});
