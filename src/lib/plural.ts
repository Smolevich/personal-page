const rules = new Intl.PluralRules("ru-RU");

// Russian picks the noun form by the number: 1 строка, 2 строки, 5 строк.
export function pluralRu(count: number, forms: { one: string; few: string; many: string }): string {
  const rule = rules.select(count);
  return rule === "one" ? forms.one : rule === "few" ? forms.few : forms.many;
}
