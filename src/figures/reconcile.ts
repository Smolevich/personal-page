export type RowStatus = "match" | "mismatch" | "no-pair";

export interface Row {
  key: string;
  left?: string | null;
  right?: string | null;
  status: RowStatus;
  note?: string;
}

export interface Side {
  title: string;
  sub?: string;
}

export type PresetName = "warehouse-ledger" | "bank-accounting" | "catalog-marketplace" | "crm-billing";

export interface ReconcileProps {
  preset?: PresetName;
  title?: string;
  left?: Side;
  right?: Side;
  rows?: Row[];
  caption?: string;
}

export interface Reconcile {
  title: string;
  left: Side;
  right: Side;
  rows: Row[];
  caption?: string;
}

export const PRESETS: Record<PresetName, Reconcile> = {
  "warehouse-ledger": {
    title: "Склад ↔ учёт",
    left: { title: "Склад", sub: "остатки на полках" },
    right: { title: "Учёт", sub: "учётная система" },
    rows: [
      { key: "SKU-1042", left: "128 шт", right: "128 шт", status: "match" },
      { key: "SKU-1043", left: "40 шт", right: "46 шт", status: "mismatch", note: "недостача 6 шт" },
      { key: "SKU-1051", left: "12 шт", right: null, status: "no-pair", note: "товар есть, в учёте нет" },
      { key: "SKU-1060", left: "75 шт", right: "75 шт", status: "match" },
      { key: "SKU-1077", left: null, right: "8 шт", status: "no-pair", note: "числится, но не найден" },
      { key: "SKU-1080", left: "30 шт", right: "30 шт", status: "match" },
    ],
  },
  "bank-accounting": {
    title: "Банк ↔ бухгалтерия",
    left: { title: "Банк", sub: "выписка" },
    right: { title: "Бухгалтерия", sub: "проводки" },
    rows: [
      { key: "п/п 311", left: "12 400 ₽", right: "12 400 ₽", status: "match" },
      { key: "п/п 312", left: "8 000 ₽", right: "8 800 ₽", status: "mismatch", note: "опечатка в сумме" },
      { key: "п/п 315", left: "3 150 ₽", right: null, status: "no-pair", note: "платёж не проведён" },
      { key: "п/п 318", left: "640 ₽", right: "640 ₽", status: "match" },
      { key: "п/п 320", left: null, right: "1 000 ₽", status: "no-pair", note: "проводка без платежа" },
    ],
  },
  "catalog-marketplace": {
    title: "Каталог ↔ маркетплейс",
    left: { title: "Каталог", sub: "свои карточки" },
    right: { title: "Маркетплейс", sub: "выгрузка площадки" },
    rows: [
      { key: "art-77", left: "1 290 ₽", right: "1 290 ₽", status: "match" },
      { key: "art-78", left: "1 190 ₽", right: "1 290 ₽", status: "mismatch", note: "цена не обновилась" },
      { key: "art-81", left: "490 ₽", right: null, status: "no-pair", note: "карточка не выгружена" },
      { key: "art-90", left: "2 450 ₽", right: "2 450 ₽", status: "match" },
      { key: "art-93", left: null, right: "990 ₽", status: "no-pair", note: "снят с продажи, но висит на площадке" },
    ],
  },
  "crm-billing": {
    title: "CRM ↔ биллинг",
    left: { title: "CRM", sub: "клиенты и тарифы" },
    right: { title: "Биллинг", sub: "выставленные счета" },
    rows: [
      { key: "«Чайка»", left: "Pro", right: "Pro", status: "match" },
      { key: "«Ромашка»", left: "Pro", right: "Basic", status: "mismatch", note: "тариф сменили, счёт старый" },
      { key: "«Луна»", left: "Basic", right: null, status: "no-pair", note: "счёт не выставлен" },
      { key: "«Сокол»", left: "Team", right: "Team", status: "match" },
      { key: "«Ветер»", left: null, right: "Pro", status: "no-pair", note: "счёт клиенту, которого нет в CRM" },
    ],
  },
};

export function resolveReconcile(props: ReconcileProps): Reconcile {
  const base = PRESETS[props.preset ?? "warehouse-ledger"];
  return {
    title: props.title ?? base.title,
    left: props.left ?? base.left,
    right: props.right ?? base.right,
    rows: props.rows ?? base.rows,
    caption: props.caption ?? base.caption,
  };
}

export function totals(rows: Row[]): Record<RowStatus, number> {
  const out: Record<RowStatus, number> = { match: 0, mismatch: 0, "no-pair": 0 };
  for (const row of rows) out[row.status] += 1;
  return out;
}
