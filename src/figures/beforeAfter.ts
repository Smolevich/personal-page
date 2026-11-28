export interface BeforeAfterMetric {
  label: string;
  before: number;
  after: number;
  unit?: string;
  better?: "lower" | "higher";
}

export interface BeforeAfterProps {
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  metrics: BeforeAfterMetric[];
  caption?: string;
}

export interface Change {
  percent: number;
  text: string;
  good: boolean;
}

export function change({ before, after, better = "lower" }: BeforeAfterMetric): Change {
  if (before === 0) return { percent: 0, text: after === 0 ? "0 %" : "новое", good: better === "higher" };
  const percent = Math.round(((after - before) / before) * 100);
  const good = better === "lower" ? after <= before : after >= before;
  return { percent, text: `${percent > 0 ? "+" : percent < 0 ? "−" : ""}${Math.abs(percent)} %`, good };
}

const formatter = new Intl.NumberFormat("ru-RU");
export const formatValue = (value: number, unit?: string) => `${formatter.format(value)}${unit ? (unit === "%" ? " %" : ` ${unit}`) : ""}`;
