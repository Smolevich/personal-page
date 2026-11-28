import { describe, expect, test } from "vitest";
import { aCase, aPage } from "../test/fixture";
import { applyPrivacy } from "./privacy";
import type { Recommendation } from "./types";

const contacts = {
  email: "rollo@example.com",
  phone: "+000",
  url: "https://rollo.example.com",
  profiles: [
    { network: "Telegram", url: "https://t.me/example" },
    { network: "LinkedIn", url: "https://linkedin.com/in/example" },
    { network: "GitHub", url: "https://github.com/example" },
  ],
};

const recommendation = (consent: Recommendation["consent"]): Recommendation => ({
  author: "Сова Агата",
  role: "CTO",
  company: "Ночная логистика",
  relation: "manager",
  text: "Хороший енот.",
  consent,
});

describe("applyPrivacy", () => {
  test("hides every personal contact when no flag is set", () => {
    const { basics } = applyPrivacy(aPage({}, contacts));
    expect(basics.email).toBeUndefined();
    expect(basics.phone).toBeUndefined();
    expect(basics.url).toBeUndefined();
    expect(basics.profiles).toEqual([]);
  });

  test("shows exactly the contacts whose flag is on", () => {
    const { basics } = applyPrivacy(aPage({ privacy: { contacts: { telegram: true, email: true, github: true } } }, contacts));
    expect(basics.email).toBe("rollo@example.com");
    expect(basics.phone).toBeUndefined();
    expect(basics.url).toBeUndefined();
    expect(basics.profiles?.map((p) => p.network)).toEqual(["Telegram", "GitHub"]);
  });

  test("drops a recommendation without consent", () => {
    const data = applyPrivacy(aPage({ recommendations: [recommendation({ given: false })] }));
    expect(data.x.recommendations).toEqual([]);
  });

  test("keeps a private recommendation only while the page is not indexable", () => {
    const recs = [recommendation({ given: true, scope: "private" })];
    expect(applyPrivacy(aPage({ recommendations: recs })).x.recommendations).toHaveLength(1);
    expect(applyPrivacy(aPage({ recommendations: recs, privacy: { noindex: false } })).x.recommendations).toEqual([]);
  });

  test("replaces employer names everywhere and keeps the stack dots pointing at the same job", () => {
    const data = applyPrivacy(
      aPage({
        privacy: { showEmployers: false },
        cases: [aCase()],
        recommendations: [recommendation({ given: true })],
        stack: [{ group: "Языки", items: [{ name: "Go", at: ["Ночная логистика"] }] }],
      }),
    );
    expect(JSON.stringify(data)).not.toContain("Ночная логистика");
    expect(data.x.stack?.[0].items[0].at).toEqual([data.work?.[0].name]);
  });

  test("removes dates when they are hidden", () => {
    const data = applyPrivacy(aPage({ privacy: { showDates: false }, cases: [aCase()] }));
    expect(data.work?.[0].startDate).toBeUndefined();
    expect(data.x.cases?.[0].period).toBeUndefined();
  });
});
