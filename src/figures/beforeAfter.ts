export interface BeforeAfterMetric {
  label: string;
  before: number;
  after: number;
  unit?: string;
  better?: "lower" | "higher";
  // The change in the person's own words ("≈ −50 %"); the page never derives one from the numbers.
  change?: string;
}

export interface BeforeAfterProps {
  title?: string;
  beforeLabel?: string;
  afterLabel?: string;
  metrics: BeforeAfterMetric[];
  caption?: string;
}

export interface Change {
  text: string;
  good: boolean;
}

const formatter = new Intl.NumberFormat("ru-RU");
const formatUnit = (unit?: string) => (unit ? (unit === "%" ? " %" : ` ${unit}`) : "");
export const formatValue = (value: number, unit?: string) => `${formatter.format(value)}${formatUnit(unit)}`;

export function change({ before, after, unit, better = "lower", change: said }: BeforeAfterMetric): Change {
  const good = better === "lower" ? after <= before : after >= before;
  return { text: said ?? `${formatter.format(before)} → ${formatter.format(after)}${formatUnit(unit)}`, good };
}
