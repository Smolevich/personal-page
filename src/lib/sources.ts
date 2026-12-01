export type Lang = "ru" | "en";

const LABELS: Record<Lang, Record<string, string>> = {
  ru: { self: "со слов автора", resume: "резюме", linkedin: "LinkedIn" },
  en: { self: "in the author's words", resume: "résumé", linkedin: "LinkedIn" },
};

const LEAD: Record<Lang, string> = { ru: "Откуда факты", en: "Where the facts come from" };

// The page has no language field, so the person's own words decide which language the footer speaks.
export function pageLang(texts: (string | undefined)[]): Lang {
  return texts.some((text) => text && /[а-яё]/i.test(text)) ? "ru" : "en";
}

export function describeSources(sources: string[], lang: Lang): string {
  return `${LEAD[lang]}: ${sources.map((source) => LABELS[lang][source] ?? source).join(", ")}.`;
}
