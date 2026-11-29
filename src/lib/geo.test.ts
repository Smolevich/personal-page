import { describe, expect, test } from "vitest";
import { aCase, aPage } from "../test/fixture";
import { geoFiles, jsonLdScript, personJsonLd } from "./geo";
import { headHtml } from "./head";
import { applyPrivacy } from "./privacy";
import type { PageData } from "./types";

const contacts = {
  email: "rollo@example.com",
  phone: "+000",
  profiles: [
    { network: "GitHub", url: "https://github.com/example" },
    { network: "Telegram", url: "https://t.me/example" },
  ],
  summary: "Енот-инженер, десять лет в backend.",
};

const page = (x: Partial<PageData["x"]> = {}): PageData =>
  applyPrivacy(
    aPage(
      {
        privacy: { noindex: false, contacts: { github: true } },
        cases: [aCase()],
        page: { blocks: [{ type: "hero" }, { type: "cases" }, { type: "timeline" }] },
        ...x,
      },
      contacts,
    ),
  );

const everything = (data: PageData) =>
  [...Object.values(geoFiles(data, "https://me.example", "/p/")), headHtml(data, "https://me.example/p/")].join("\n");

describe("geo files", () => {
  test("are generated from the page data", () => {
    const files = geoFiles(page(), "https://me.example", "/p/");
    expect(Object.keys(files).sort()).toEqual(["index.md", "llms.txt"]);
    expect(files["index.md"]).toContain("# Ролло Полоскун");
    expect(files["index.md"]).toContain("Заказы поставщикам");
    expect(files["index.md"]).toContain("Ручной разбор упал с 9 % до 0,7 %.");
    expect(files["llms.txt"]).toMatch(/^# Ролло Полоскун\n\n> /);
    expect(files["llms.txt"]).toContain("(https://me.example/p/index.md)");
    expect(files["llms.txt"]).toContain("[GitHub](https://github.com/example)");
  });

  test("links stay relative when the site origin is unknown", () => {
    expect(geoFiles(page(), undefined, "/p/")["llms.txt"]).toContain("(/p/index.md)");
  });

  test("JSON-LD is a ProfilePage whose main entity is a Person", () => {
    const ld = personJsonLd(page(), "https://me.example/p/") as Record<string, any>;
    expect(ld["@type"]).toBe("ProfilePage");
    expect(ld.mainEntity).toMatchObject({ "@type": "Person", name: "Ролло Полоскун", jobTitle: "Tech Lead" });
    expect(ld.mainEntity.sameAs).toEqual(["https://github.com/example"]);
    expect(headHtml(page())).toContain('<script type="application/ld+json">');
  });

  test("a value cannot close the JSON-LD script tag", () => {
    const data = page();
    data.basics.name = "</script><b>x";
    expect(jsonLdScript(data, undefined).match(/<\/script>/g)).toHaveLength(1);
  });
});

describe("geo files and privacy", () => {
  test("contacts without a flag are in none of the outputs", () => {
    const text = everything(page());
    expect(text).not.toContain("rollo@example.com");
    expect(text).not.toContain("+000");
    expect(text).not.toContain("t.me/example");
    expect(text).toContain("github.com/example");
  });

  test("a hidden employer and hidden dates are not in the markdown", () => {
    const data = page({ privacy: { noindex: false, showEmployers: false, showDates: false } });
    const md = geoFiles(data, undefined, "/")["index.md"];
    expect(md).not.toContain("Ночная логистика");
    expect(md).not.toContain("2022-03");
    expect(md).toContain("Компания 1");
  });

  test("a block switched off on the page is not in the markdown", () => {
    const data = page({ page: { blocks: [{ type: "hero" }, { type: "cases", enabled: false }] } });
    expect(geoFiles(data, undefined, "/")["index.md"]).not.toContain("Заказы поставщикам");
  });

  test("a recommendation without consent is not in the markdown", () => {
    const rec = { author: "Сова", role: "CTO", relation: "manager" as const, text: "Секретный отзыв." };
    const data = page({
      page: { blocks: [{ type: "recommendations" }] },
      recommendations: [{ ...rec, consent: { given: false } }, { ...rec, text: "Открытый отзыв.", consent: { given: true, scope: "public" } }],
    });
    const md = geoFiles(data, undefined, "/")["index.md"];
    expect(md).toContain("Открытый отзыв.");
    expect(md).not.toContain("Секретный отзыв.");
  });
});

describe("geo files and noindex", () => {
  test.each([[{ noindex: true }], [{}]])("no files and no JSON-LD when privacy is %j", (privacy) => {
    const data = page({ privacy });
    expect(geoFiles(data, "https://me.example", "/p/")).toEqual({});
    const head = headHtml(data);
    expect(head).not.toContain("ld+json");
    expect(head).toContain("noindex");
  });
});
