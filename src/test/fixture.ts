import type { Case, PageData } from "../lib/types";

export const aCase = (overrides: Partial<Case> = {}): Case => ({
  id: "orders",
  title: "Заказы поставщикам",
  customer: { name: "отдел закупок", kind: "internal" },
  org: "Ночная логистика",
  period: "2023",
  problem: "Заказы терялись в чате.",
  decision: "Процесс с повтором и откатом.",
  why: { alternatives: [{ option: "cron", rejected: "нет отката" }], argument: "Движок хранит состояние." },
  result: "Ручной разбор упал с 9 % до 0,7 %.",
  ...overrides,
});

export const aPage = (x: Partial<PageData["x"]> = {}, basics: Partial<PageData["basics"]> = {}): PageData => ({
  basics: { name: "Ролло Полоскун", label: "Tech Lead", ...basics },
  work: [{ name: "Ночная логистика", position: "Tech Lead", startDate: "2022-03" }],
  x: { page: { blocks: [{ type: "hero" }] }, ...x },
});
